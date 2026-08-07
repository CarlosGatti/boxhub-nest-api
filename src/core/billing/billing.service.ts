import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  BillingProvider,
  BillingSubscriptionStatus,
  Prisma,
} from '@prisma/client';
import Stripe from 'stripe';
import { PrismaService } from '../prisma/prisma.service';
import { StripeBillingService } from './stripe/stripe-billing.service';
import {
  BillingCheckoutSessionType,
  BillingPlanType,
  BillingPortalSessionType,
  BillingSubscriptionType,
  CreateBillingCheckoutInput,
  CreateBillingPortalInput,
} from './dto/billing.types';
import {
  BillingProvider as GqlBillingProvider,
  BillingSubscriptionStatus as GqlBillingSubscriptionStatus,
} from './billing.enums';

const ENTITLED_STATUSES: BillingSubscriptionStatus[] = [
  BillingSubscriptionStatus.ACTIVE,
  BillingSubscriptionStatus.TRIALING,
];

@Injectable()
export class BillingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly stripeBilling: StripeBillingService,
  ) {}

  async listPlans(appCode: string): Promise<BillingPlanType[]> {
    const app = await this.resolveApp(appCode);
    const plans = await this.prisma.billingPlan.findMany({
      where: { appId: app.id, active: true },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
    return plans.map((plan) => this.toPlanType(plan, app.code));
  }

  async getMySubscription(
    userId: number,
    appCode: string,
  ): Promise<BillingSubscriptionType | null> {
    const app = await this.resolveApp(appCode);
    const sub = await this.prisma.billingSubscription.findUnique({
      where: { userId_appId: { userId, appId: app.id } },
      include: { plan: true },
    });
    if (!sub) return null;
    return this.toSubscriptionType(sub, app.code);
  }

  async hasActiveEntitlement(userId: number, appCode: string): Promise<boolean> {
    const sub = await this.getMySubscription(userId, appCode);
    return sub?.isEntitled === true;
  }

  async createCheckoutSession(
    userId: number,
    email: string,
    input: CreateBillingCheckoutInput,
  ): Promise<BillingCheckoutSessionType> {
    const app = await this.resolveApp(input.appCode);
    const plan = await this.prisma.billingPlan.findUnique({
      where: { appId_code: { appId: app.id, code: input.planCode } },
    });
    if (!plan?.active) {
      throw new NotFoundException(
        `Plan ${input.planCode} not found for ${input.appCode}`,
      );
    }
    if (!plan.stripePriceId) {
      throw new BadRequestException(
        `Plan ${input.planCode} is not configured for Stripe (missing stripePriceId)`,
      );
    }

    const customer = await this.getOrCreateStripeCustomer(userId, email);
    const metadata = {
      userId: String(userId),
      appCode: app.code,
      planCode: plan.code,
      appId: String(app.id),
      planId: String(plan.id),
    };

    const session = await this.stripeBilling.createCheckoutSession({
      customerId: customer.stripeCustomerId,
      priceId: plan.stripePriceId,
      successUrl: input.successUrl,
      cancelUrl: input.cancelUrl,
      metadata,
    });

    if (!session.url) {
      throw new BadRequestException('Stripe did not return a checkout URL');
    }

    return {
      url: session.url,
      appCode: app.code,
      planCode: plan.code,
    };
  }

  async createPortalSession(
    userId: number,
    input: CreateBillingPortalInput,
  ): Promise<BillingPortalSessionType> {
    await this.resolveApp(input.appCode);
    const customer = await this.prisma.billingCustomer.findUnique({
      where: { userId },
    });
    if (!customer) {
      throw new BadRequestException(
        'No billing customer found. Subscribe to a plan first.',
      );
    }

    const session = await this.stripeBilling.createPortalSession(
      customer.stripeCustomerId,
      input.returnUrl,
    );

    return { url: session.url };
  }

  async handleStripeEvent(event: Stripe.Event): Promise<void> {
    switch (event.type) {
      case 'checkout.session.completed':
        await this.onCheckoutCompleted(
          event.data.object as Stripe.Checkout.Session,
        );
        break;
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        await this.syncStripeSubscription(
          event.data.object as Stripe.Subscription,
        );
        break;
      case 'customer.subscription.deleted':
        await this.onStripeSubscriptionDeleted(
          event.data.object as Stripe.Subscription,
        );
        break;
      case 'invoice.payment_failed':
        await this.onInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;
      default:
        this.stripeBilling.logUnhandledEvent(event.type);
    }
  }

  private async onCheckoutCompleted(session: Stripe.Checkout.Session) {
    const subscriptionId =
      typeof session.subscription === 'string'
        ? session.subscription
        : session.subscription?.id;
    if (!subscriptionId || !this.stripeBilling.isConfigured()) return;

    const stripe = await this.fetchStripeSubscription(subscriptionId);
    if (stripe) {
      await this.syncStripeSubscription(stripe);
    }
  }

  private async onStripeSubscriptionDeleted(subscription: Stripe.Subscription) {
    const existing = await this.prisma.billingSubscription.findUnique({
      where: { externalSubscriptionId: subscription.id },
    });
    if (!existing) return;

    await this.prisma.billingSubscription.update({
      where: { id: existing.id },
      data: {
        status: BillingSubscriptionStatus.CANCELED,
        canceledAt: new Date(),
        cancelAtPeriodEnd: false,
        currentPeriodEnd: subscription.ended_at
          ? new Date(subscription.ended_at * 1000)
          : existing.currentPeriodEnd,
      },
    });
  }

  private async onInvoicePaymentFailed(invoice: Stripe.Invoice) {
    const subscriptionId = this.readInvoiceSubscriptionId(invoice);
    if (!subscriptionId) return;

    await this.prisma.billingSubscription.updateMany({
      where: { externalSubscriptionId: subscriptionId },
      data: { status: BillingSubscriptionStatus.PAST_DUE },
    });
  }

  async syncStripeSubscription(subscription: Stripe.Subscription) {
    const metadata = subscription.metadata ?? {};
    let userId = Number(metadata.userId);
    let appId = Number(metadata.appId);
    let planId = metadata.planId ? Number(metadata.planId) : null;

    if (!userId || !appId) {
      const existing = await this.prisma.billingSubscription.findUnique({
        where: { externalSubscriptionId: subscription.id },
      });
      if (!existing) return;
      userId = existing.userId;
      appId = existing.appId;
      planId = existing.planId;
    }

    if (!planId && subscription.items.data[0]?.price?.id) {
      const priceId = subscription.items.data[0].price.id;
      const plan = await this.prisma.billingPlan.findFirst({
        where: { appId, stripePriceId: priceId },
      });
      planId = plan?.id ?? null;
    }

    const customerId =
      typeof subscription.customer === 'string'
        ? subscription.customer
        : subscription.customer?.id ?? null;

    const status = this.stripeBilling.mapStripeStatus(subscription.status);
    const { currentPeriodStart, currentPeriodEnd } =
      this.readSubscriptionPeriod(subscription);

    await this.prisma.billingSubscription.upsert({
      where: { userId_appId: { userId, appId } },
      create: {
        userId,
        appId,
        planId,
        provider: BillingProvider.STRIPE,
        externalCustomerId: customerId,
        externalSubscriptionId: subscription.id,
        status,
        currentPeriodStart,
        currentPeriodEnd,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        canceledAt: subscription.canceled_at
          ? new Date(subscription.canceled_at * 1000)
          : null,
        metadata: metadata as Prisma.InputJsonValue,
      },
      update: {
        planId,
        externalCustomerId: customerId,
        externalSubscriptionId: subscription.id,
        status,
        currentPeriodStart,
        currentPeriodEnd,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        canceledAt: subscription.canceled_at
          ? new Date(subscription.canceled_at * 1000)
          : null,
        metadata: metadata as Prisma.InputJsonValue,
      },
    });
  }

  private readInvoiceSubscriptionId(invoice: Stripe.Invoice): string | null {
    const legacy = invoice as Stripe.Invoice & {
      subscription?: string | { id?: string } | null;
    };
    if (typeof legacy.subscription === 'string') return legacy.subscription;
    if (legacy.subscription && typeof legacy.subscription === 'object') {
      return legacy.subscription.id ?? null;
    }
    const parentSub = invoice.parent?.subscription_details?.subscription;
    if (typeof parentSub === 'string') return parentSub;
    return null;
  }

  private readSubscriptionPeriod(subscription: Stripe.Subscription): {
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
  } {
    const raw = subscription as Stripe.Subscription & {
      current_period_start?: number;
      current_period_end?: number;
    };
    return {
      currentPeriodStart: raw.current_period_start
        ? new Date(raw.current_period_start * 1000)
        : null,
      currentPeriodEnd: raw.current_period_end
        ? new Date(raw.current_period_end * 1000)
        : null,
    };
  }

  private async getOrCreateStripeCustomer(userId: number, email: string) {
    const existing = await this.prisma.billingCustomer.findUnique({
      where: { userId },
    });
    if (existing) return existing;

    const stripeCustomer = await this.stripeBilling.createCustomer(email, {
      userId: String(userId),
    });

    return this.prisma.billingCustomer.create({
      data: {
        userId,
        email,
        stripeCustomerId: stripeCustomer.id,
      },
    });
  }

  private async fetchStripeSubscription(
    subscriptionId: string,
  ): Promise<Stripe.Subscription | null> {
    if (!this.stripeBilling.isConfigured()) return null;
    try {
      const secret = process.env.STRIPE_SECRET_KEY!.trim();
      const stripe = new Stripe(secret);
      return stripe.subscriptions.retrieve(subscriptionId);
    } catch {
      return null;
    }
  }

  private async resolveApp(appCode: string) {
    const normalized = appCode.trim().toUpperCase();
    const app = await this.prisma.app.findUnique({
      where: { code: normalized },
    });
    if (!app) {
      throw new NotFoundException(`App ${normalized} not found`);
    }
    return app;
  }

  private toPlanType(
    plan: {
      id: number;
      code: string;
      name: string;
      description: string | null;
      interval: string;
      amountCents: number | null;
      currency: string;
      active: boolean;
      sortOrder: number;
    },
    appCode: string,
  ): BillingPlanType {
    return {
      id: plan.id,
      appCode,
      code: plan.code,
      name: plan.name,
      description: plan.description,
      interval: plan.interval,
      amountCents: plan.amountCents,
      currency: plan.currency,
      active: plan.active,
      sortOrder: plan.sortOrder,
    };
  }

  private toSubscriptionType(
    sub: {
      id: number;
      provider: BillingProvider;
      status: BillingSubscriptionStatus;
      currentPeriodStart: Date | null;
      currentPeriodEnd: Date | null;
      cancelAtPeriodEnd: boolean;
      canceledAt: Date | null;
      plan: { code: string } | null;
    },
    appCode: string,
  ): BillingSubscriptionType {
    const now = Date.now();
    const entitledByStatus = ENTITLED_STATUSES.includes(sub.status);
    const entitledByPeriod =
      !sub.currentPeriodEnd || sub.currentPeriodEnd.getTime() > now;
    return {
      id: sub.id,
      appCode,
      provider: sub.provider as GqlBillingProvider,
      status: sub.status as GqlBillingSubscriptionStatus,
      planCode: sub.plan?.code ?? null,
      isEntitled: entitledByStatus && entitledByPeriod,
      currentPeriodStart: sub.currentPeriodStart,
      currentPeriodEnd: sub.currentPeriodEnd,
      cancelAtPeriodEnd: sub.cancelAtPeriodEnd,
      canceledAt: sub.canceledAt,
    };
  }
}
