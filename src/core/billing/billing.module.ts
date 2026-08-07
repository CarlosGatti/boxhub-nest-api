import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BillingResolver } from './billing.resolver';
import { BillingService } from './billing.service';
import { SubscriptionGuard } from './guards/subscription.guard';
import { StripeBillingService } from './stripe/stripe-billing.service';
import { StripeWebhookController } from './stripe/stripe-webhook.controller';

@Module({
  controllers: [StripeWebhookController],
  providers: [
    BillingService,
    BillingResolver,
    StripeBillingService,
    SubscriptionGuard,
    PrismaService,
  ],
  exports: [BillingService, SubscriptionGuard],
})
export class BillingModule {}
