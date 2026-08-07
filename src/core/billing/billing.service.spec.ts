import { BillingSubscriptionStatus } from '@prisma/client';
import { BillingService } from './billing.service';
import { StripeBillingService } from './stripe/stripe-billing.service';

describe('BillingService', () => {
  const prisma = {
    app: { findUnique: jest.fn() },
    billingPlan: { findMany: jest.fn(), findUnique: jest.fn(), findFirst: jest.fn() },
    billingCustomer: { findUnique: jest.fn(), create: jest.fn() },
    billingSubscription: {
      findUnique: jest.fn(),
      upsert: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
    },
  };

  const stripeBilling = {
    isConfigured: jest.fn().mockReturnValue(true),
    createCustomer: jest.fn(),
    createCheckoutSession: jest.fn(),
    createPortalSession: jest.fn(),
    mapStripeStatus: jest.fn().mockReturnValue(BillingSubscriptionStatus.ACTIVE),
    logUnhandledEvent: jest.fn(),
  };

  const service = new BillingService(
    prisma as any,
    stripeBilling as unknown as StripeBillingService,
  );

  beforeEach(() => jest.clearAllMocks());

  it('lists active plans for an app', async () => {
    prisma.app.findUnique.mockResolvedValue({ id: 1, code: 'ACADEMY' });
    prisma.billingPlan.findMany.mockResolvedValue([
      {
        id: 10,
        code: 'pro_monthly',
        name: 'Pro',
        description: null,
        interval: 'month',
        amountCents: 2900,
        currency: 'usd',
        active: true,
        sortOrder: 1,
      },
    ]);

    const plans = await service.listPlans('academy');
    expect(plans).toHaveLength(1);
    expect(plans[0].appCode).toBe('ACADEMY');
  });

  it('reports entitled when subscription is active and in period', async () => {
    prisma.app.findUnique.mockResolvedValue({ id: 1, code: 'ACADEMY' });
    prisma.billingSubscription.findUnique.mockResolvedValue({
      id: 5,
      provider: 'STRIPE',
      status: BillingSubscriptionStatus.ACTIVE,
      currentPeriodStart: new Date('2026-01-01'),
      currentPeriodEnd: new Date('2099-01-01'),
      cancelAtPeriodEnd: false,
      canceledAt: null,
      plan: { code: 'pro_monthly' },
    });

    await expect(service.hasActiveEntitlement(7, 'ACADEMY')).resolves.toBe(true);
  });

  it('reports not entitled when subscription is canceled', async () => {
    prisma.app.findUnique.mockResolvedValue({ id: 1, code: 'ACADEMY' });
    prisma.billingSubscription.findUnique.mockResolvedValue({
      id: 5,
      provider: 'STRIPE',
      status: BillingSubscriptionStatus.CANCELED,
      currentPeriodStart: null,
      currentPeriodEnd: null,
      cancelAtPeriodEnd: false,
      canceledAt: new Date(),
      plan: null,
    });

    await expect(service.hasActiveEntitlement(7, 'ACADEMY')).resolves.toBe(false);
  });
});
