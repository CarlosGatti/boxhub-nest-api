import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import Stripe from 'stripe';
import { BillingSubscriptionStatus } from '@prisma/client';
import { assertStripeRedirectUrl } from './stripe-redirect-url.util';

@Injectable()
export class StripeBillingService {
  private readonly logger = new Logger(StripeBillingService.name);
  private readonly stripe: Stripe | null;

  constructor() {
    const secret = process.env.STRIPE_SECRET_KEY?.trim();
    this.stripe = secret ? new Stripe(secret) : null;
  }

  isConfigured(): boolean {
    return this.stripe != null;
  }

  private client(): Stripe {
    if (!this.stripe) {
      throw new ServiceUnavailableException(
        'Stripe is not configured (STRIPE_SECRET_KEY missing)',
      );
    }
    return this.stripe;
  }

  async createCustomer(email: string, metadata: Record<string, string>) {
    return this.client().customers.create({
      email,
      metadata,
    });
  }

  async createCheckoutSession(input: {
    customerId: string;
    priceId: string;
    successUrl: string;
    cancelUrl: string;
    metadata: Record<string, string>;
  }) {
    const successUrl = assertStripeRedirectUrl(input.successUrl, 'successUrl');
    const cancelUrl = assertStripeRedirectUrl(input.cancelUrl, 'cancelUrl');

    try {
      return await this.client().checkout.sessions.create({
        mode: 'subscription',
        customer: input.customerId,
        line_items: [{ price: input.priceId, quantity: 1 }],
        success_url: successUrl,
        cancel_url: cancelUrl,
        allow_promotion_codes: true,
        metadata: input.metadata,
        subscription_data: {
          metadata: input.metadata,
        },
      });
    } catch (error) {
      if (error instanceof Stripe.errors.StripeInvalidRequestError) {
        this.logger.warn(`Stripe checkout failed: ${error.message}`);
        throw new BadRequestException(
          `Stripe checkout failed: ${error.message}`,
        );
      }
      throw error;
    }
  }

  async createPortalSession(customerId: string, returnUrl: string) {
    const safeReturnUrl = assertStripeRedirectUrl(returnUrl, 'returnUrl');

    try {
      return await this.client().billingPortal.sessions.create({
        customer: customerId,
        return_url: safeReturnUrl,
      });
    } catch (error) {
      if (error instanceof Stripe.errors.StripeInvalidRequestError) {
        this.logger.warn(`Stripe portal failed: ${error.message}`);
        throw new BadRequestException(
          `Stripe portal failed: ${error.message}`,
        );
      }
      throw error;
    }
  }

  constructWebhookEvent(payload: Buffer, signature: string): Stripe.Event {
    const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
    if (!secret) {
      throw new BadRequestException('STRIPE_WEBHOOK_SECRET is not configured');
    }
    return this.client().webhooks.constructEvent(payload, signature, secret);
  }

  mapStripeStatus(status: Stripe.Subscription.Status): BillingSubscriptionStatus {
    switch (status) {
      case 'active':
        return BillingSubscriptionStatus.ACTIVE;
      case 'trialing':
        return BillingSubscriptionStatus.TRIALING;
      case 'past_due':
        return BillingSubscriptionStatus.PAST_DUE;
      case 'canceled':
        return BillingSubscriptionStatus.CANCELED;
      case 'unpaid':
        return BillingSubscriptionStatus.UNPAID;
      case 'paused':
        return BillingSubscriptionStatus.PAUSED;
      case 'incomplete':
      case 'incomplete_expired':
      default:
        return BillingSubscriptionStatus.INCOMPLETE;
    }
  }

  logUnhandledEvent(type: string) {
    this.logger.debug(`Unhandled Stripe event: ${type}`);
  }
}
