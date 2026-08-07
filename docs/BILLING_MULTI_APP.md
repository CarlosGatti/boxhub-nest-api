# Billing — Multi-App Subscriptions (Stripe)

Shared billing module for all products in `boxhub-nest-api`. One Stripe account, many apps (`ACADEMY`, `BUCKET`, …).

## Architecture

```
App (ACADEMY, BUCKET, …)
  └── BillingPlan (pro_monthly, pro_yearly) → stripePriceId
  └── BillingSubscription (one per user per app)
User
  └── BillingCustomer (one Stripe customer per user)
```

Legacy `User.isPremium` + Lemon webhook remain for Discart — **do not mix** with new billing unless you add a bridge.

## Setup

### 1. Stripe Dashboard

1. Create Products + recurring Prices (test mode OK)
2. Enable **Customer Portal**
3. Webhook endpoint: `https://www.discart.me/webhooks/stripe`
4. Events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`

### 2. Environment

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ACADEMY_PRO_MONTHLY=price_...
STRIPE_PRICE_ACADEMY_PRO_YEARLY=price_...
STRIPE_PRICE_BUCKET_PRO_MONTHLY=price_...
STRIPE_PRICE_QRACK_PRO_SEMIANNUAL=price_...
QRACK_FRONTEND_URL=https://your-qrack-app.example.com
```

### 3. Database

```bash
npx prisma migrate deploy
npm run seed:apps
npm run seed:billing-plans
```

Plans without a Stripe price env var are seeded **inactive**.

## GraphQL API

### Public — pricing page

```graphql
query BillingPlans($appCode: String!) {
  billingPlans(appCode: $appCode) {
    code
    name
    description
    interval
    amountCents
    currency
  }
}
```

### Authenticated

```graphql
query MyBillingSubscription($appCode: String!) {
  myBillingSubscription(appCode: $appCode) {
    status
    isEntitled
    planCode
    currentPeriodEnd
    cancelAtPeriodEnd
  }
}

mutation CreateBillingCheckoutSession($input: CreateBillingCheckoutInput!) {
  createBillingCheckoutSession(input: $input) {
    url
  }
}

mutation CreateBillingPortalSession($input: CreateBillingPortalInput!) {
  createBillingPortalSession(input: $input) {
    url
  }
}
```

Example checkout variables:

```json
{
  "input": {
    "appCode": "ACADEMY",
    "planCode": "pro_monthly",
    "successUrl": "https://request-academy.vercel.app/subscribe/success",
    "cancelUrl": "https://request-academy.vercel.app/pricing"
  }
}
```

## Protect premium features

In any resolver (e.g. Academy):

```typescript
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/core/auth/guards/jwt-auth.guard';
import { RequireSubscription, SubscriptionGuard } from 'src/core/billing/guards/subscription.guard';

@UseGuards(JwtAuthGuard, SubscriptionGuard)
@RequireSubscription('ACADEMY')
@Mutation(() => SomeType)
premiumFeature() { ... }
```

Or call `BillingService.hasActiveEntitlement(userId, 'ACADEMY')` in service layer.

## Add a new product

1. Ensure `App` row exists (`seed:apps`)
2. Add plans in `prisma/seed.billing-plans.ts` + env price IDs
3. Frontend: pricing page with `billingPlans(appCode: "YOUR_APP")`
4. Gate features with `@RequireSubscription('YOUR_APP')`

## Apple App Store (QRACK Phase 2)

Apple IAP syncs into the **same** `BillingSubscription` table (`provider: APPLE`) so `myBillingSubscription.isEntitled` unlocks QRACK Pro limits.

**Implementation agent script:** [`qrack-backend-cursor-agent-apple-iap.md`](./qrack-backend-cursor-agent-apple-iap.md)

Summary:

1. Add `BillingPlan.appleProductId` + seed `APPLE_PRODUCT_QRACK_PRO_SEMIANNUAL`
2. Verify StoreKit 2 JWS via App Store Server API
3. GraphQL `verifyAppleSubscription` (JWT)
4. Webhook `POST /webhooks/apple` (App Store Server Notifications V2)
5. Keep Stripe for web/Android; iOS uses IAP only for digital Pro

## Local webhook testing

```bash
stripe listen --forward-to localhost:3000/webhooks/stripe
# copy whsec_... to STRIPE_WEBHOOK_SECRET
```

## Files

| Path | Purpose |
|------|---------|
| `src/core/billing/billing.service.ts` | Entitlements, checkout, sync |
| `src/core/billing/stripe/stripe-billing.service.ts` | Stripe SDK |
| `src/core/billing/stripe/stripe-webhook.controller.ts` | Webhook |
| `src/core/billing/guards/subscription.guard.ts` | `@RequireSubscription` |

## QRACK free tier (backend enforced)

| Resource | Free | Pro (`isEntitled`) |
|----------|------|---------------------|
| Storages | 1 | Unlimited |
| Containers | 10 | Unlimited |
| Items | 100 | Unlimited |
| Members per storage | 1 | Unlimited |

GraphQL: `qrackUsageSummary` — see [`qrack-frontend-cursor-agent-billing.md`](./qrack-frontend-cursor-agent-billing.md).

Frontend agent docs:

- Academy: [`defined-academy-frontend-cursor-agent-billing.md`](./defined-academy-frontend-cursor-agent-billing.md)
- QRACK: [`qrack-frontend-cursor-agent-billing.md`](./qrack-frontend-cursor-agent-billing.md)
