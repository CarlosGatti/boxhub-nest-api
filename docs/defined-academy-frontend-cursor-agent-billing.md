# Cursor Agent Script — Multi-App Billing & Subscriptions (Frontend)

Use this in the **RE-Quest Academy frontend** (or any app in the monorepo that shares `boxhub-nest-api` auth) to implement **professional Stripe subscription billing**.

Backend **already exists** — shared module at `src/core/billing/`. **No new API work required** for user-facing billing.

---

## Read first

| Doc | Purpose |
|-----|---------|
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT, login, `me` query |
| [`defined-academy-frontend-cursor-agent.md`](./defined-academy-frontend-cursor-agent.md) | Academy routes, auth store, UI conventions |
| [`BILLING_MULTI_APP.md`](./BILLING_MULTI_APP.md) | Backend architecture, Stripe setup, webhook |
| [`defined-academy-frontend-cursor-agent-user-avatar-upload.md`](./defined-academy-frontend-cursor-agent-user-avatar-upload.md) | Pattern for shared lib + settings pages |

Backend source:

| Path | Purpose |
|------|---------|
| `src/core/billing/billing.resolver.ts` | GraphQL API |
| `src/core/billing/billing.service.ts` | Entitlements, checkout, sync |
| `src/core/billing/guards/subscription.guard.ts` | `@RequireSubscription('ACADEMY')` on premium resolvers |
| `prisma/seed.billing-plans.ts` | Plan catalog per app |

---

## Product goal

Build a **production-grade subscription experience** for RE-Quest Academy (`appCode: ACADEMY`):

1. **Public pricing page** — show plans from backend catalog (no hardcoded prices)
2. **Subscribe flow** — redirect to **Stripe Hosted Checkout** (PCI-safe)
3. **Success page** — confirm entitlement after webhook sync
4. **Billing settings** — current plan, renewal date, manage/cancel via **Stripe Customer Portal**
5. **Premium gating UX** — upgrade prompts on locked features; respect `isEntitled`
6. **Multi-app ready** — same code works for `BUCKET`, etc. via env var

Typical surfaces:

| Surface | Route example |
|---------|----------------|
| Pricing / Plans | `/pricing`, `/subscribe` |
| Checkout success | `/subscribe/success` |
| Checkout canceled | `/subscribe/canceled` |
| Account billing | `/settings/billing`, `/workspace/settings/billing` |
| Upgrade prompts | inline on premium-gated pages |

---

## What the API provides (not full admin CRUD)

The backend exposes **user-facing billing operations**, not an admin plan editor:

| Operation | GraphQL | Auth | Notes |
|-----------|---------|------|-------|
| **Read** plan catalog | `billingPlans(appCode)` | Public | Active plans only |
| **Read** my subscription | `myBillingSubscription(appCode)` | JWT | `null` if never subscribed |
| **Create** checkout | `createBillingCheckoutSession` | JWT | Returns Stripe URL — redirect user |
| **Manage** subscription | `createBillingPortalSession` | JWT | Cancel, change card, invoices — all in Stripe Portal |

**Plan CRUD** (create/edit prices) is **backend + Stripe Dashboard** via `seed:billing-plans` and env price IDs — **not** exposed to the frontend. Do **not** build admin plan CRUD unless a future admin API is added.

Legacy `User.isPremium` (Lemon / Discart) is **separate** — Academy billing uses `myBillingSubscription.isEntitled` only.

---

## Hard constraints (security & compliance)

1. **Never put Stripe secret keys on the frontend.** Only backend uses `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, price IDs.
2. **Do not integrate `@stripe/stripe-js`, Stripe Elements, or card fields.** Use **Hosted Checkout** URLs from the backend only.
3. **Do not trust URL query params** (`?success=true`, `session_id=…`) as proof of payment. Always confirm via `myBillingSubscription.isEntitled`.
4. **JWT required** for checkout and portal mutations. Pricing list is public.
5. **Same-origin redirect URLs only** — `successUrl`, `cancelUrl`, and `returnUrl` must be built from your app's public origin (see allowlist helper below). Never pass user-controlled URLs to the API.
6. **Entitlement source of truth** is `myBillingSubscription.isEntitled` (backend computes from status + period). Do not cache entitlement in localStorage without TTL/refetch.
7. **Webhook delay** — after Stripe checkout, entitlement may take **2–10 seconds**. Success page must poll or show “activating…” state.
8. **iOS native apps** — do not embed Stripe Checkout in-app for digital subscriptions; use Safari / web for Phase 1. App Store IAP is a future backend provider (`APPLE`).
9. **Match existing auth patterns** — same JWT storage, GraphQL client, and login redirect as Defined / Academy site.
10. **No global redesign** — reuse layout, tokens, typography from the existing frontend.

---

## Environment variables (frontend only)

```env
# GraphQL (same as rest of Academy app)
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql

# Public site origin — used to build success/cancel/return URLs
# Must match the deployed frontend URL (no trailing slash)
NEXT_PUBLIC_SITE_URL=https://request-academy.vercel.app

# Which product this frontend bills for (multi-app monorepo)
NEXT_PUBLIC_BILLING_APP_CODE=ACADEMY
```

### Local development

```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3000/graphql
NEXT_PUBLIC_SITE_URL=http://localhost:5173
NEXT_PUBLIC_BILLING_APP_CODE=ACADEMY
```

### What NOT to add on the frontend

```env
# ❌ NEVER in frontend .env
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_ACADEMY_PRO_MONTHLY=
```

Those live **only** on the backend (`boxhub-nest-api` `.env`). Plans and prices are synced server-side.

### Backend env (reference — ops / not frontend)

Backend needs (for your awareness when debugging empty pricing):

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ACADEMY_PRO_MONTHLY=price_...
STRIPE_PRICE_ACADEMY_PRO_YEARLY=price_...
```

Run on backend: `npx prisma migrate deploy && npm run seed:billing-plans`

If price env vars are missing, plans seed as **inactive** and `billingPlans` returns empty — frontend should show “Plans unavailable” not fake prices.

---

## GraphQL schema (copy-paste)

### Enums (for UI labels)

```graphql
enum BillingProvider {
  STRIPE
  APPLE
  LEMON
}

enum BillingSubscriptionStatus {
  ACTIVE
  TRIALING
  PAST_DUE
  CANCELED
  INCOMPLETE
  UNPAID
  PAUSED
}
```

### Queries

```graphql
query BillingPlans($appCode: String!) {
  billingPlans(appCode: $appCode) {
    id
    appCode
    code
    name
    description
    interval
    amountCents
    currency
    active
    sortOrder
  }
}

query MyBillingSubscription($appCode: String!) {
  myBillingSubscription(appCode: $appCode) {
    id
    appCode
    provider
    status
    planCode
    isEntitled
    currentPeriodStart
    currentPeriodEnd
    cancelAtPeriodEnd
    canceledAt
  }
}
```

### Mutations

```graphql
mutation CreateBillingCheckoutSession($input: CreateBillingCheckoutInput!) {
  createBillingCheckoutSession(input: $input) {
    url
    appCode
    planCode
  }
}

mutation CreateBillingPortalSession($input: CreateBillingPortalInput!) {
  createBillingPortalSession(input: $input) {
    url
  }
}
```

### Input shapes

```typescript
// CreateBillingCheckoutInput
{
  appCode: string;      // "ACADEMY"
  planCode: string;     // "pro_monthly" | "pro_yearly"
  successUrl: string;   // https://yoursite.com/subscribe/success
  cancelUrl: string;    // https://yoursite.com/pricing
}

// CreateBillingPortalInput
{
  appCode: string;
  returnUrl: string;    // https://yoursite.com/settings/billing
}
```

### Example checkout variables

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

---

## TypeScript types (frontend)

```typescript
export type BillingPlan = {
  id: number;
  appCode: string;
  code: string;
  name: string;
  description?: string | null;
  interval: string; // "month" | "year"
  amountCents?: number | null;
  currency: string;
  active: boolean;
  sortOrder: number;
};

export type BillingSubscriptionStatus =
  | 'ACTIVE'
  | 'TRIALING'
  | 'PAST_DUE'
  | 'CANCELED'
  | 'INCOMPLETE'
  | 'UNPAID'
  | 'PAUSED';

export type BillingSubscription = {
  id: number;
  appCode: string;
  provider: 'STRIPE' | 'APPLE' | 'LEMON';
  status: BillingSubscriptionStatus;
  planCode?: string | null;
  isEntitled: boolean;
  currentPeriodStart?: string | null;
  currentPeriodEnd?: string | null;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string | null;
};

export type BillingCheckoutSession = {
  url: string;
  appCode: string;
  planCode: string;
};

export type BillingPortalSession = {
  url: string;
};
```

---

## Shared lib — config & security helpers

Create **`src/lib/billing/`** (or monorepo `packages/shared-billing/`):

### `billing-config.ts`

```typescript
export function getBillingAppCode(): string {
  return (
    process.env.NEXT_PUBLIC_BILLING_APP_CODE?.trim().toUpperCase() ||
    'ACADEMY'
  );
}

export function getSiteOrigin(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  if (!raw) {
    throw new Error('NEXT_PUBLIC_SITE_URL is not configured');
  }
  return raw.replace(/\/$/, '');
}

/** Prevent open redirects — only same-origin paths or configured site origin. */
export function buildBillingUrl(path: string): string {
  const origin = getSiteOrigin();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${normalizedPath}`;
}

export const BILLING_ROUTES = {
  pricing: '/pricing',
  success: '/subscribe/success',
  canceled: '/subscribe/canceled',
  settings: '/settings/billing',
} as const;
```

### `format-money.ts`

```typescript
export function formatPlanPrice(
  amountCents: number | null | undefined,
  currency: string,
  locale = 'en-US',
): string {
  if (amountCents == null) return '—';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amountCents / 100);
}

export function formatInterval(interval: string): string {
  if (interval === 'month') return 'month';
  if (interval === 'year') return 'year';
  return interval;
}
```

### `subscription-labels.ts`

```typescript
import type { BillingSubscriptionStatus } from './types';

export function subscriptionStatusLabel(status: BillingSubscriptionStatus): string {
  const map: Record<BillingSubscriptionStatus, string> = {
    ACTIVE: 'Active',
    TRIALING: 'Trial',
    PAST_DUE: 'Payment issue',
    CANCELED: 'Canceled',
    INCOMPLETE: 'Incomplete',
    UNPAID: 'Unpaid',
    PAUSED: 'Paused',
  };
  return map[status] ?? status;
}

export function subscriptionStatusTone(
  status: BillingSubscriptionStatus,
): 'success' | 'warning' | 'danger' | 'neutral' {
  if (status === 'ACTIVE' || status === 'TRIALING') return 'success';
  if (status === 'PAST_DUE' || status === 'INCOMPLETE') return 'warning';
  if (status === 'CANCELED' || status === 'UNPAID') return 'danger';
  return 'neutral';
}
```

### `poll-entitlement.ts`

```typescript
type PollOptions = {
  maxAttempts?: number;
  intervalMs?: number;
};

/** Poll until webhook sync sets isEntitled (or timeout). */
export async function pollUntilEntitled(
  fetchSubscription: () => Promise<{ isEntitled: boolean } | null | undefined>,
  options: PollOptions = {},
): Promise<boolean> {
  const { maxAttempts = 15, intervalMs = 2000 } = options;

  for (let i = 0; i < maxAttempts; i++) {
    const sub = await fetchSubscription();
    if (sub?.isEntitled === true) return true;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  return false;
}
```

---

## GraphQL documents

### `billing.graphql.ts`

```typescript
import { gql } from '@apollo/client'; // or urql / graphql-request — match project

export const BILLING_PLANS = gql`
  query BillingPlans($appCode: String!) {
    billingPlans(appCode: $appCode) {
      id
      appCode
      code
      name
      description
      interval
      amountCents
      currency
      active
      sortOrder
    }
  }
`;

export const MY_BILLING_SUBSCRIPTION = gql`
  query MyBillingSubscription($appCode: String!) {
    myBillingSubscription(appCode: $appCode) {
      id
      appCode
      provider
      status
      planCode
      isEntitled
      currentPeriodStart
      currentPeriodEnd
      cancelAtPeriodEnd
      canceledAt
    }
  }
`;

export const CREATE_BILLING_CHECKOUT_SESSION = gql`
  mutation CreateBillingCheckoutSession($input: CreateBillingCheckoutInput!) {
    createBillingCheckoutSession(input: $input) {
      url
      appCode
      planCode
    }
  }
`;

export const CREATE_BILLING_PORTAL_SESSION = gql`
  mutation CreateBillingPortalSession($input: CreateBillingPortalInput!) {
    createBillingPortalSession(input: $input) {
      url
    }
  }
`;
```

---

## Hooks

### `useBillingPlans.ts`

```typescript
import { useQuery } from '@apollo/client';
import { BILLING_PLANS } from './billing.graphql';
import { getBillingAppCode } from './billing-config';

export function useBillingPlans(appCode = getBillingAppCode()) {
  const { data, loading, error, refetch } = useQuery(BILLING_PLANS, {
    variables: { appCode },
    fetchPolicy: 'cache-and-network',
  });

  return {
    plans: data?.billingPlans ?? [],
    loading,
    error,
    refetch,
  };
}
```

### `useSubscription.ts`

Primary hook for gating and settings:

```typescript
import { useQuery } from '@apollo/client';
import { MY_BILLING_SUBSCRIPTION } from './billing.graphql';
import { getBillingAppCode } from './billing-config';

export function useSubscription(appCode = getBillingAppCode()) {
  const { data, loading, error, refetch } = useQuery(MY_BILLING_SUBSCRIPTION, {
    variables: { appCode },
    fetchPolicy: 'cache-and-network',
    // Skip when logged out — match your auth hook
    skip: false, // set to !isAuthenticated in real code
  });

  const subscription = data?.myBillingSubscription ?? null;

  return {
    subscription,
    isEntitled: subscription?.isEntitled === true,
    loading,
    error,
    refetch,
  };
}
```

Wire `skip: !isAuthenticated` using existing auth store.

### `useCheckout.ts`

```typescript
import { useMutation } from '@apollo/client';
import {
  buildBillingUrl,
  BILLING_ROUTES,
  getBillingAppCode,
} from './billing-config';
import { CREATE_BILLING_CHECKOUT_SESSION } from './billing.graphql';

export function useCheckout() {
  const [mutate, { loading, error }] = useMutation(
    CREATE_BILLING_CHECKOUT_SESSION,
  );

  async function startCheckout(planCode: string) {
    const appCode = getBillingAppCode();
    const { data } = await mutate({
      variables: {
        input: {
          appCode,
          planCode,
          successUrl: buildBillingUrl(BILLING_ROUTES.success),
          cancelUrl: buildBillingUrl(BILLING_ROUTES.canceled),
        },
      },
    });

    const url = data?.createBillingCheckoutSession?.url;
    if (!url) throw new Error('Checkout URL missing');

    // Full-page redirect — do not open in iframe (Stripe blocks + PCI)
    window.location.assign(url);
  }

  return { startCheckout, loading, error };
}
```

### `useBillingPortal.ts`

```typescript
import { useMutation } from '@apollo/client';
import {
  buildBillingUrl,
  BILLING_ROUTES,
  getBillingAppCode,
} from './billing-config';
import { CREATE_BILLING_PORTAL_SESSION } from './billing.graphql';

export function useBillingPortal() {
  const [mutate, { loading, error }] = useMutation(
    CREATE_BILLING_PORTAL_SESSION,
  );

  async function openPortal() {
    const { data } = await mutate({
      variables: {
        input: {
          appCode: getBillingAppCode(),
          returnUrl: buildBillingUrl(BILLING_ROUTES.settings),
        },
      },
    });

    const url = data?.createBillingPortalSession?.url;
    if (!url) throw new Error('Portal URL missing');
    window.location.assign(url);
  }

  return { openPortal, loading, error };
}
```

---

## UI components

### `PricingPlanCard.tsx`

```tsx
type Props = {
  plan: BillingPlan;
  highlighted?: boolean;
  onSelect: (planCode: string) => void;
  loading?: boolean;
  currentPlanCode?: string | null;
};

export function PricingPlanCard({
  plan,
  highlighted,
  onSelect,
  loading,
  currentPlanCode,
}: Props) {
  const price = formatPlanPrice(plan.amountCents, plan.currency);
  const isCurrent = currentPlanCode === plan.code;

  return (
    <article
      className={highlighted ? 'ring-2 ring-primary' : 'border border-slate-200'}
    >
      <h3>{plan.name}</h3>
      {plan.description && <p>{plan.description}</p>}
      <p>
        <strong>{price}</strong>
        <span> / {formatInterval(plan.interval)}</span>
      </p>
      <button
        type="button"
        disabled={loading || isCurrent}
        onClick={() => onSelect(plan.code)}
      >
        {isCurrent ? 'Current plan' : 'Subscribe'}
      </button>
    </article>
  );
}
```

Style with existing design tokens — above is structural only.

### `SubscriptionBadge.tsx`

Show in header/settings when entitled:

```tsx
export function SubscriptionBadge({ isEntitled }: { isEntitled: boolean }) {
  if (!isEntitled) return null;
  return <span className="badge-pro">Pro</span>;
}
```

### `UpgradePrompt.tsx`

For premium-gated content:

```tsx
export function UpgradePrompt({ featureName }: { featureName?: string }) {
  return (
    <div role="region" aria-label="Upgrade required">
      <h3>Upgrade to Pro</h3>
      <p>
        {featureName
          ? `${featureName} is available on RE-Quest Academy Pro.`
          : 'This feature requires an active subscription.'}
      </p>
      <a href="/pricing">View plans</a>
    </div>
  );
}
```

### `SubscriptionGate.tsx`

```tsx
export function SubscriptionGate({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { isEntitled, loading } = useSubscription();

  if (loading) return <div aria-busy="true">Loading subscription…</div>;
  if (!isEntitled) return <>{fallback ?? <UpgradePrompt />}</>;
  return <>{children}</>;
}
```

**Important:** Backend may also enforce `@RequireSubscription('ACADEMY')` on premium mutations — UI gate is UX only; always handle GraphQL `403 Forbidden` gracefully.

---

## Pages

### `/pricing`

**Public.** Load `billingPlans`.

Flow:

1. Render plan cards (monthly/yearly toggle optional if both exist)
2. If user already entitled → show “You’re on Pro” + link to billing settings
3. CTA **Subscribe**:
   - Not logged in → redirect to login with `?returnUrl=/pricing` (existing auth pattern)
   - Logged in → `startCheckout(planCode)` → full redirect to Stripe

Empty state: no plans → “Subscriptions are not available yet” (backend misconfigured).

Optional: show trust copy — “Secure payment by Stripe”, link to Terms/Privacy.

### `/subscribe/success`

**Authenticated preferred** (user returns from Stripe logged in).

Flow:

1. Show “Activating your subscription…” spinner
2. Call `pollUntilEntitled(() => refetch subscription)`
3. Success → welcome message + CTA to workspace
4. Timeout (~30s) → “Payment received — activation may take a minute” + manual refresh button + link to billing settings

**Do not** read `session_id` from query string for entitlement.

### `/subscribe/canceled`

User clicked Back on Stripe Checkout.

- Friendly message: “Checkout canceled — no charge was made”
- Button back to `/pricing`

### `/settings/billing`

**Authenticated.**

Show:

| Field | Source |
|-------|--------|
| Plan name | Match `planCode` to `billingPlans` name |
| Status | `subscriptionStatusLabel(status)` |
| Renews / ends | `currentPeriodEnd` formatted |
| Cancel pending | `cancelAtPeriodEnd === true` → “Access until {date}” |

Actions:

- **Subscribe** (if no subscription) → link to pricing
- **Manage subscription** (if has Stripe customer) → `openPortal()`
- **Upgrade** (if on monthly and yearly exists) → checkout yearly (optional)

Portal handles: update payment method, cancel, view invoices — **do not rebuild these in custom UI**.

---

## UX flows (diagram)

```
/pricing (public)
    │
    ├─ not logged in → /login?returnUrl=/pricing
    │
    └─ logged in → createBillingCheckoutSession
              │
              └─ redirect window.location → Stripe Hosted Checkout
                        │
            ┌───────────┴───────────┐
            ▼                       ▼
   /subscribe/success      /subscribe/canceled
            │
            poll myBillingSubscription.isEntitled
            (webhook sync 2–10s)
            │
            └─ entitled → workspace

/settings/billing
    │
    └─ createBillingPortalSession → Stripe Customer Portal
              │
              └─ returnUrl → /settings/billing
```

---

## Error handling

| GraphQL / UX | User message | Action |
|--------------|--------------|--------|
| 401 Unauthorized | Session expired | Redirect login with return URL |
| Plan not found | Plan unavailable | Refresh pricing; contact support |
| No billing customer (portal) | Subscribe first | Link to `/pricing` |
| Network error | Could not reach server | Retry; check `NEXT_PUBLIC_GRAPHQL_URL` |
| Empty `billingPlans` | Plans not configured | Ops issue — backend seed / Stripe prices |
| 403 on premium mutation | Subscription required | Show `<UpgradePrompt />` |
| Poll timeout on success | Activating… | Show refresh + billing settings link |

Parse GraphQL errors safely — do not expose raw Stripe messages to users.

```typescript
function getBillingErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return 'Something went wrong. Please try again.';
}
```

---

## Premium feature gating (Academy)

Use **`isEntitled`** everywhere — not `User.isPremium`.

```tsx
function PremiumReportsSection() {
  const { isEntitled, loading } = useSubscription();

  if (loading) return <Skeleton />;
  if (!isEntitled) return <UpgradePrompt featureName="Advanced reports" />;

  return <ReportsDashboard />;
}
```

When backend adds `@RequireSubscription('ACADEMY')` on a mutation, handle errors:

```typescript
if (error?.graphQLErrors?.[0]?.extensions?.statusCode === 403) {
  // show upgrade prompt
}
```

Suggested premium surfaces (confirm with product):

- Data Audit Lab exports / advanced filters
- Career journey premium modules
- Certificate downloads (if applicable)

**Do not gate** free catalog, public marketing pages, or login.

---

## Suggested file structure

```
src/lib/billing/
  billing-config.ts
  billing.graphql.ts
  format-money.ts
  subscription-labels.ts
  poll-entitlement.ts
  types.ts
  index.ts

src/features/billing/
  hooks/
    useBillingPlans.ts
    useSubscription.ts
    useCheckout.ts
    useBillingPortal.ts
  components/
    PricingPlanCard.tsx
    PricingGrid.tsx
    SubscriptionBadge.tsx
    UpgradePrompt.tsx
    SubscriptionGate.tsx
    BillingSettingsPanel.tsx
  pages/
    PricingPage.tsx
    SubscribeSuccessPage.tsx
    SubscribeCanceledPage.tsx
    BillingSettingsPage.tsx
```

Add nav links:

- Marketing header → **Pricing**
- User menu / settings → **Billing**

---

## Accessibility & professional UX checklist

- [ ] Pricing cards are keyboard-focusable; buttons have clear labels
- [ ] Loading states on checkout/portal buttons (`aria-busy`)
- [ ] Success page announces status to screen readers (`role="status"`)
- [ ] Do not trap user in modal for payment — full redirect to Stripe is correct
- [ ] Show currency and billing interval clearly before checkout
- [ ] Link to Terms of Service and Privacy Policy near checkout CTA
- [ ] “Secure payment processed by Stripe” trust line (no Stripe logo misuse — follow [Stripe branding guidelines](https://stripe.com/docs/stripe-js/reference#stripe-mark))
- [ ] Handle `PAST_DUE` in settings — prompt to open portal to fix payment
- [ ] Handle `cancelAtPeriodEnd` — show end date, not immediate lockout

---

## Stripe test mode (development)

Use Stripe **test mode** cards on Hosted Checkout:

| Card | Result |
|------|--------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 9995` | Declined |

Any future expiry, any CVC, any postal code.

Local webhook (backend dev):

```bash
stripe listen --forward-to localhost:3000/webhooks/stripe
```

Frontend still uses deployed or local GraphQL — entitlement updates require webhook reaching backend.

---

## Cursor agent prompt (copy-paste)

```
Implement subscription billing UI for RE-Quest Academy following
boxhub-nest-api/docs/defined-academy-frontend-cursor-agent-billing.md
and backend docs/BILLING_MULTI_APP.md.

Backend is ready — do NOT add new API endpoints or Stripe secret keys to the frontend.

App code: ACADEMY (from NEXT_PUBLIC_BILLING_APP_CODE).

Implement:

1. Shared lib (src/lib/billing/):
   - billing-config (getBillingAppCode, getSiteOrigin, buildBillingUrl, BILLING_ROUTES)
   - GraphQL documents: billingPlans, myBillingSubscription, createBillingCheckoutSession, createBillingPortalSession
   - formatPlanPrice, subscriptionStatusLabel, pollUntilEntitled

2. Hooks:
   - useBillingPlans, useSubscription (exports isEntitled), useCheckout, useBillingPortal

3. Pages:
   - /pricing — public plan cards from billingPlans query
   - /subscribe/success — poll myBillingSubscription.isEntitled (do NOT trust URL params)
   - /subscribe/canceled — friendly return to pricing
   - /settings/billing — current plan + Manage subscription via portal

4. Components:
   - PricingPlanCard, UpgradePrompt, SubscriptionGate, BillingSettingsPanel
   - SubscriptionBadge in header when isEntitled

5. Auth integration:
   - Checkout/portal require JWT; pricing list is public
   - Login redirect with returnUrl when anonymous user clicks Subscribe
   - skip useSubscription when logged out

6. Premium gating UX:
   - useSubscription().isEntitled for locked features
   - UpgradePrompt with link to /pricing
   - Handle GraphQL 403 on premium mutations

Security rules (mandatory):
- NO @stripe/stripe-js, NO card fields, NO Stripe publishable key required
- ONLY redirect to URLs returned by createBillingCheckoutSession / createBillingPortalSession
- successUrl, cancelUrl, returnUrl built via buildBillingUrl() from NEXT_PUBLIC_SITE_URL
- Never store isEntitled in localStorage as permanent truth — refetch from API

Env vars to document in .env.example:
- NEXT_PUBLIC_GRAPHQL_URL
- NEXT_PUBLIC_SITE_URL
- NEXT_PUBLIC_BILLING_APP_CODE=ACADEMY

Match existing Academy/Defined UI tokens, auth store, and GraphQL client patterns.
Do NOT use User.isPremium for Academy billing.

Deliver: working pricing → Stripe test checkout → success poll → billing settings → portal.
Test: 401 handling, empty plans, cancel flow, cancelAtPeriodEnd display, upgrade prompt on gated page.
```

---

## Test checklist

- [ ] `/pricing` loads plans for `ACADEMY` (monthly + yearly if seeded)
- [ ] Anonymous Subscribe → login → returns to pricing → checkout works
- [ ] Checkout redirects to `checkout.stripe.com` (test mode)
- [ ] Test card `4242…` completes payment
- [ ] `/subscribe/success` shows entitled within ~30s (poll)
- [ ] `/settings/billing` shows plan name, status, renewal date
- [ ] **Manage subscription** opens Stripe Customer Portal
- [ ] Cancel at period end → `cancelAtPeriodEnd` true, still entitled until `currentPeriodEnd`
- [ ] After period ends (or immediate cancel in test) → `isEntitled` false, upgrade prompts appear
- [ ] Declined card shows Stripe error on their page (no crash in app)
- [ ] `/subscribe/canceled` shows no charge message
- [ ] Portal without prior subscription → friendly error + link to pricing
- [ ] `NEXT_PUBLIC_SITE_URL` wrong origin → checkout still works if URLs match deployed site
- [ ] Premium mutation 403 → UpgradePrompt, no uncaught exception
- [ ] Mobile Safari checkout + return to success page works

---

## iOS / App Store note

- **Web (Safari)**: Stripe Hosted Checkout is fine for Phase 1.
- **Native iOS app**: digital subscriptions generally require **Apple IAP** — do not embed Stripe Checkout in the native WebView for subscriptions.
- Future: backend will sync `provider: APPLE` into the same `myBillingSubscription` query — frontend code stays the same.

---

## Troubleshooting

| Symptom | Likely cause |
|---------|----------------|
| Empty pricing page | Backend missing `STRIPE_PRICE_*` env → run `seed:billing-plans` |
| Success page never entitled | Webhook not configured / wrong `STRIPE_WEBHOOK_SECRET` |
| Portal “No billing customer” | User never completed checkout |
| 401 on checkout | JWT missing or expired |
| CORS errors | Frontend origin not allowed on API nginx |

---

## Related backend setup (for devops — not frontend code)

1. Stripe Dashboard → Products + Prices (test mode)
2. Webhook `POST https://www.discart.me/webhooks/stripe`
3. Events: `checkout.session.completed`, `customer.subscription.*`, `invoice.payment_failed`
4. Enable **Customer Portal** in Stripe Dashboard
5. Backend `.env` + `npm run seed:billing-plans`
