# Cursor Agent Script — QRACK Apple In-App Purchase (Backend Phase 2)

Implement **Apple IAP** on `boxhub-nest-api` so iOS purchases sync into the **same** `BillingSubscription` table and entitlement query as Stripe.

**Workspace:** `boxhub-nest-api` (this repo) — not the mobile app.

Related docs:

| Doc | Purpose |
|-----|---------|
| [`BILLING_MULTI_APP.md`](./BILLING_MULTI_APP.md) | Existing Stripe billing |
| [`qrack-frontend-cursor-agent-billing.md`](./qrack-frontend-cursor-agent-billing.md) | Mobile Stripe Phase 1 + post-IAP mobile tasks |

---

## Why (App Store Guideline 3.1.1)

QRACK Pro unlocks **digital features inside the iOS app** (unlimited storages/containers/items). Apple requires **In-App Purchase** for that on iOS.

| Platform | Payment |
|----------|---------|
| **iOS native app** | Apple IAP (StoreKit 2) |
| **Web / Android** | Stripe Hosted Checkout (existing) |

Both must converge on:

```graphql
myBillingSubscription(appCode: "QRACK") { isEntitled }
qrackUsageSummary { isEntitled }
```

**Do not remove Stripe.** Add Apple as second provider (`BillingProvider.APPLE`).

---

## Current state (already exists)

| Item | Status |
|------|--------|
| `BillingProvider.APPLE` enum | ✅ in Prisma |
| `BillingSubscription.provider` | ✅ |
| `myBillingSubscription` / `hasActiveEntitlement` | ✅ provider-agnostic |
| QRACK free-tier limits | ✅ `qrackUsageSummary` |
| Stripe checkout + webhook | ✅ Phase 1 |
| Apple validation / GraphQL | ❌ **implement in this task** |

Schema note: `BillingSubscription.externalSubscriptionId` is **unique** — use Apple `originalTransactionId` (stable across renewals).

---

## Product mapping (QRACK launch)

Align with Stripe semiannual plan:

| Field | Value |
|-------|--------|
| App code | `QRACK` |
| Plan code (DB) | `pro_semiannual` |
| Stripe price | `STRIPE_PRICE_QRACK_PRO_SEMIANNUAL` (existing) |
| Apple product ID | e.g. `com.definedlab.qrack.pro.semiannual` (App Store Connect) |
| Price | $20 USD / 6 months auto-renewable subscription |

One `BillingPlan` row, two provider IDs (`stripePriceId` + `appleProductId`).

---

## Hard constraints

1. **Never trust the client alone** — validate Apple transactions server-side (App Store Server API).
2. **Same entitlement source** — upsert `BillingSubscription` with `provider: APPLE`; `isEntitled` logic unchanged.
3. **One subscription per user per app** — `@@unique([userId, appId])`. If user switches Stripe → Apple, **update** same row (don't create duplicate).
4. **JWT required** on sync mutation (user must be logged in).
5. **Do not break Stripe** — existing webhook + checkout unchanged.
6. **Use App Store Server API** (StoreKit 2 / JWS) — avoid legacy `verifyReceipt` unless blocked.
7. **Register Apple enums once** — re-export from `@generated/prisma/*` (same fix as Stripe enums; no duplicate `registerEnumType`).
8. Follow existing Nest patterns: module under `src/core/billing/apple/`.

---

## Schema change (required)

Add optional Apple product ID to plans:

```prisma
model BillingPlan {
  // ... existing fields
  appleProductId String?
}
```

Migration: `add_billing_plan_apple_product_id`

Update `prisma/seed.billing-plans.ts` for QRACK:

```typescript
{
  appCode: 'QRACK',
  code: 'pro_semiannual',
  // ...
  envPriceKey: 'STRIPE_PRICE_QRACK_PRO_SEMIANNUAL',
  envAppleProductKey: 'APPLE_PRODUCT_QRACK_PRO_SEMIANNUAL',
}
```

Seed reads `process.env.APPLE_PRODUCT_QRACK_PRO_SEMIANNUAL` into `appleProductId`.

---

## Environment variables (backend `.env`)

```env
# Apple App Store Connect — App Store Server API
APPLE_APP_STORE_ISSUER_ID=
APPLE_APP_STORE_KEY_ID=
# .p8 private key contents (use \n for newlines) OR path via APPLE_APP_STORE_PRIVATE_KEY_PATH
APPLE_APP_STORE_PRIVATE_KEY=
APPLE_APP_STORE_BUNDLE_ID=com.definedlab.qrack
APPLE_APP_STORE_ENVIRONMENT=Sandbox
# Sandbox | Production

# Product ID (must match App Store Connect subscription)
APPLE_PRODUCT_QRACK_PRO_SEMIANNUAL=com.definedlab.qrack.pro.semiannual

# App Store Server Notifications V2 (webhook verification)
APPLE_APP_STORE_NOTIFICATION_ROOT_CA=
# or rely on Apple's JWKS verification library
```

Add same keys to `.env.ex` and `.env.production.example` (empty placeholders).

---

## App Store Connect setup (ops checklist)

1. **App** → QRACK bundle ID `com.definedlab.qrack`
2. **Subscriptions** → Subscription group "QRACK Pro"
3. Create **auto-renewable subscription**:
   - Product ID: `com.definedlab.qrack.pro.semiannual`
   - Duration: **6 months**
   - Price: **$19.99** or **$20.00** (Apple tier closest to $20)
4. **App Store Server API** → generate **In-App Purchase key** (.p8)
   - Issuer ID, Key ID → env vars above
5. **App Store Server Notifications** → Version 2
   - Production URL: `https://www.discart.me/webhooks/apple`
   - Sandbox URL: use ngrok / stripe-style tunnel for local dev
6. **Sandbox testers** in Users and Access → Sandbox

---

## Architecture

```
iOS StoreKit 2 purchase
       │
       ▼
Mobile sends transactionId (+ optional signedTransaction JWS)
       │
       ▼
GraphQL verifyAppleSubscription (JWT)
       │
       ▼
AppleBillingService → App Store Server API GET /inApps/v1/transactions/{id}
       │
       ▼
Upsert BillingSubscription (provider: APPLE, externalSubscriptionId: originalTransactionId)
       │
       ▼
myBillingSubscription.isEntitled === true
       │
       ▼
qrackUsageSummary limits null (Pro)

Parallel path:
App Store Server Notifications V2 → POST /webhooks/apple → sync renewals/cancellations
```

---

## Files to create / modify

### New

| Path | Purpose |
|------|---------|
| `src/core/billing/apple/apple-billing.service.ts` | JWT for App Store API, fetch/validate transaction, map status |
| `src/core/billing/apple/apple-notification.controller.ts` | `POST /webhooks/apple` — Server Notifications V2 |
| `src/core/billing/dto/apple-billing.types.ts` | GraphQL input/output types |
| `prisma/migrations/..._add_apple_product_id/migration.sql` | `appleProductId` column |

### Modify

| Path | Change |
|------|--------|
| `prisma/schema.prisma` | `BillingPlan.appleProductId` |
| `prisma/seed.billing-plans.ts` | Apple product env |
| `src/core/billing/billing.service.ts` | `verifyAppleSubscription()`, delegate to AppleBillingService |
| `src/core/billing/billing.resolver.ts` | New mutation |
| `src/core/billing/billing.module.ts` | Register Apple providers |
| `src/main.ts` | Raw body for `/webhooks/apple` if needed for JWS |
| `.env.ex`, `.env.production.example` | Apple env vars |
| `docs/BILLING_MULTI_APP.md` | Apple section |

---

## GraphQL API (add)

### Mutation — client calls after StoreKit purchase

```graphql
mutation VerifyAppleSubscription($input: VerifyAppleSubscriptionInput!) {
  verifyAppleSubscription(input: $input) {
    appCode
    provider
    status
    isEntitled
    planCode
    currentPeriodEnd
  }
}
```

### Input

```typescript
@InputType()
export class VerifyAppleSubscriptionInput {
  @Field()
  appCode: string; // "QRACK"

  @Field()
  transactionId: string; // StoreKit Transaction.id

  @Field({ nullable: true })
  signedTransactionInfo?: string; // JWS from StoreKit 2 (preferred if available)
}
```

### Output

Reuse `BillingSubscriptionType` (already has `provider`, `isEntitled`, etc.).

### Resolver

```typescript
@UseGuards(JwtAuthGuard)
@Mutation(() => BillingSubscriptionType, { name: 'verifyAppleSubscription' })
verifyAppleSubscription(
  @CurrentUser() user: User,
  @Args('input') input: VerifyAppleSubscriptionInput,
) {
  return this.billingService.verifyAppleSubscription(user.id, input);
}
```

---

## AppleBillingService — implementation guide

### 1. App Store Server API auth

Generate ES256 JWT (valid ~20 min):

- iss = `APPLE_APP_STORE_ISSUER_ID`
- bid = `APPLE_APP_STORE_BUNDLE_ID`
- kid = `APPLE_APP_STORE_KEY_ID`
- Sign with `.p8` private key

Base URL:

- Sandbox: `https://api.storekit-sandbox.itunes.apple.com`
- Production: `https://api.storekit.itunes.apple.com`

### 2. Get transaction info

```
GET /inApps/v1/transactions/{transactionId}
Authorization: Bearer {apple_api_jwt}
```

Decode signed JWS payload (`signedTransactionInfo` in response):

| Field | Use |
|-------|-----|
| `originalTransactionId` | `externalSubscriptionId` (unique) |
| `productId` | Match `BillingPlan.appleProductId` |
| `expiresDate` | `currentPeriodEnd` |
| `purchaseDate` | `currentPeriodStart` |
| `revocationDate` | → CANCELED |
| `bundleId` | Must match env |

### 3. Map to BillingSubscription

```typescript
await prisma.billingSubscription.upsert({
  where: { userId_appId: { userId, appId } },
  create: {
    userId,
    appId,
    planId,
    provider: BillingProvider.APPLE,
    externalSubscriptionId: originalTransactionId,
    externalCustomerId: null, // Apple has no Stripe-style customer
    status: expiresDate > now ? ACTIVE : CANCELED,
    currentPeriodStart: new Date(purchaseDate),
    currentPeriodEnd: new Date(expiresDate),
    cancelAtPeriodEnd: false,
    metadata: { productId, transactionId, environment },
  },
  update: { /* same fields */ },
});
```

### 4. Status mapping

| Apple state | BillingSubscriptionStatus |
|-------------|---------------------------|
| Active, not expired | ACTIVE |
| Expired | CANCELED |
| Refunded / revoked | CANCELED |
| Billing retry (grace) | PAST_DUE or ACTIVE per product policy |
| Free trial (if added later) | TRIALING |

Entitlement: same as Stripe — `ACTIVE`/`TRIALING` + `currentPeriodEnd > now`.

---

## Webhook — App Store Server Notifications V2

```
POST /webhooks/apple
```

1. Verify JWS signature (Apple root CA / `@apple/app-store-server-library` npm package recommended).
2. Handle notification types:
   - `SUBSCRIBED` / `DID_RENEW` → sync ACTIVE, update period
   - `EXPIRED` / `REVOKE` / `REFUND` → CANCELED
   - `DID_FAIL_TO_RENEW` → PAST_DUE
   - `GRACE_PERIOD_EXPIRED` → CANCELED or PAST_DUE
3. Lookup subscription by `originalTransactionId` → update row.
4. If no row yet, log and optionally fetch transaction from API.

**Local dev:** tunnel (ngrok) → `https://xxx.ngrok.io/webhooks/apple`

Register in App Store Connect → Server Notifications.

---

## Provider conflict policy

`@@unique([userId, appId])` — one row per user per app.

When verifying Apple purchase:

- If existing row is **STRIPE** and still ACTIVE → **prefer Apple on iOS** (user bought via IAP): update provider to APPLE and new external IDs, or reject with message "Manage subscription in App Store". **Recommended:** upsert replaces provider when Apple verification succeeds (iOS is source of truth on iOS).
- Document: user should cancel Stripe separately if they migrate (edge case).

---

## Security checklist

- [ ] Validate `bundleId` matches QRACK
- [ ] Validate `productId` matches seeded `BillingPlan.appleProductId`
- [ ] Reject transactions for wrong app code
- [ ] Rate-limit `verifyAppleSubscription` per user (optional `@nestjs/throttler`)
- [ ] Never log full JWS or private keys
- [ ] Webhook: verify Apple signature before DB writes
- [ ] Sandbox vs Production enforced via env

---

## Tests

### Unit (`apple-billing.service.spec.ts`)

- Maps Apple expiry → `isEntitled true/false`
- Maps `productId` → correct `planId`
- Rejects wrong bundleId / unknown productId

### Manual sandbox

1. Sandbox Apple ID on device
2. Purchase subscription in TestFlight / dev build
3. Call `verifyAppleSubscription` with real `transactionId`
4. Confirm `myBillingSubscription.provider === APPLE`
5. Confirm `qrackUsageSummary.isEntitled === true`
6. Create 2nd storage (beyond free limit) — should succeed

---

## NPM dependency (recommended)

```bash
yarn add @apple/app-store-server-library
```

Use official library for JWS verification + API client instead of hand-rolling.

---

## Cursor agent prompt (copy-paste)

```
Implement Apple In-App Purchase (Phase 2) for QRACK on boxhub-nest-api following
docs/qrack-backend-cursor-agent-apple-iap.md and existing src/core/billing/.

GOAL:
- iOS StoreKit 2 purchases sync to BillingSubscription with provider APPLE
- Same GraphQL: myBillingSubscription, qrackUsageSummary, hasActiveEntitlement
- Do NOT break Stripe Phase 1

IMPLEMENT:

1. Prisma: add BillingPlan.appleProductId (nullable String) + migration
2. seed.billing-plans.ts: read APPLE_PRODUCT_QRACK_PRO_SEMIANNUAL for QRACK pro_semiannual
3. src/core/billing/apple/apple-billing.service.ts
   - App Store Server API JWT auth
   - getTransactionInfo(transactionId)
   - verifyAndSyncSubscription(userId, appCode, transactionId, signedTransactionInfo?)
   - Map originalTransactionId → externalSubscriptionId
4. billing.service.ts: verifyAppleSubscription() delegating to Apple service
5. billing.resolver.ts: mutation verifyAppleSubscription (JwtAuthGuard)
   - Input: appCode, transactionId, optional signedTransactionInfo
   - Output: BillingSubscriptionType
6. apple-notification.controller.ts: POST /webhooks/apple (Server Notifications V2)
   - Verify JWS, handle SUBSCRIBED, DID_RENEW, EXPIRED, REVOKE, REFUND
7. billing.module.ts: wire providers
8. main.ts: exclude /webhooks/apple from JSON parser if needed for raw JWS body
9. .env.ex + .env.production.example: Apple env vars
10. Unit tests for status mapping + entitlement
11. Update docs/BILLING_MULTI_APP.md with Apple section

CONSTRAINTS:
- Use BillingProvider.APPLE (already in schema)
- One BillingSubscription per userId+appId (upsert)
- Re-export enums from @generated — no duplicate registerEnumType
- QRACK plan: pro_semiannual, apple product com.definedlab.qrack.pro.semiannual
- Match existing Nest/GraphQL patterns from Stripe billing module

DO NOT:
- Remove or change Stripe checkout/webhook behavior
- Use legacy verifyReceipt as primary path
- Add Stripe keys or Apple private keys to any frontend doc

After implementation: yarn build && yarn test src/core/billing/
```

---

## After backend lands — mobile agent (separate task)

Run in **QRACK mobile repo** (not this API):

1. Add `react-native-iap` or `expo-in-app-purchases` / StoreKit 2 via native module
2. **iOS:** show Apple subscription UI; **hide Stripe checkout button**
3. **Android / web:** keep Stripe (`createBillingCheckoutSession`)
4. On purchase success → call `verifyAppleSubscription` with `transactionId`
5. Poll/refetch `myBillingSubscription` + `qrackUsageSummary`
6. Settings → "Manage subscription" on iOS → `Linking.openURL('https://apps.apple.com/account/subscriptions')`

Prompt snippet for mobile agent:

```
Wire Apple IAP on iOS per boxhub-nest-api/docs/qrack-frontend-cursor-agent-billing.md
Phase 2 section. Backend mutation verifyAppleSubscription is available.
iOS: StoreKit purchase → verifyAppleSubscription → refetch isEntitled.
Hide Stripe on Platform.OS === 'ios'. Android keeps Stripe checkout.
```

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| 401 from Apple API | Check Issuer ID, Key ID, .p8 key, JWT bid |
| Product not found | `APPLE_PRODUCT_*` matches App Store Connect exactly |
| Transaction not found | Sandbox vs Production URL mismatch |
| isEntitled false after purchase | Call verifyAppleSubscription; check webhook |
| Duplicate type GraphQL error | Don't register enums twice — use @generated |
| User has Stripe + Apple | Upsert policy — one row per userId+appId |

---

## References

- [App Store Server API](https://developer.apple.com/documentation/appstoreserverapi)
- [App Store Server Notifications V2](https://developer.apple.com/documentation/appstoreservernotifications)
- [StoreKit 2](https://developer.apple.com/documentation/storekit)
- App Store Review Guideline 3.1.1 — In-App Purchase
