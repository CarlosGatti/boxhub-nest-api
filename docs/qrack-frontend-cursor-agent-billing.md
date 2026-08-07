# Cursor Agent Script — QRACK App: Billing & QRACK Pro (Mobile)

Use this document in the **QRACK mobile app repo** (React Native / Expo) to implement **QRACK Pro** billing end-to-end.

Backend **already deployed** in `boxhub-nest-api` — **do not create new API endpoints**.

---

## Read first

| Doc (in `boxhub-nest-api`) | Purpose |
|----------------------------|---------|
| [`BILLING_MULTI_APP.md`](./BILLING_MULTI_APP.md) | Backend Stripe architecture |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT login/register |
| This file | Full mobile implementation spec |

Backend references:

| Path | Purpose |
|------|---------|
| `src/core/billing/billing.resolver.ts` | Billing GraphQL |
| `src/domains/qrcode/qrcode.resolver.ts` | `qrackUsageSummary` |
| `src/domains/qrcode/qrack-billing.constants.ts` | Free limits |
| `prisma/seed.billing-plans.ts` | Plan catalog |

---

## Product summary

**Launch offer:** one plan only — **$20 USD every 6 months** (`pro_semiannual`).

| Tier | Storages | Containers | Items | Members/storage |
|------|----------|------------|-------|-----------------|
| **Free** | 1 | 10 | 100 | 1 |
| **QRACK Pro** | Unlimited | Unlimited | Unlimited | Unlimited |

Backend enforces limits on: `createStorage`, `createContainer`, `createItem`, `addMemberToStorage` → **403** with `Upgrade to QRACK Pro`.

---

## Hard constraints (mandatory)

1. **No Stripe secrets in the app** — no `sk_`, `whsec_`, `price_` env vars on mobile.
2. **No `@stripe/stripe-js`**, no card fields, no Stripe publishable key required.
3. **Checkout = backend URL only** from `createBillingCheckoutSession.url`.
4. **Entitlement = `myBillingSubscription.isEntitled`** — never trust URL params after Stripe return.
5. **Open checkout in system browser** (`expo-web-browser`) — **not** embedded WebView (App Store Phase 1).
6. **JWT** on all billing queries/mutations and `qrackUsageSummary`.
7. **Login/register with `appCode: "QRACK"`** (or header `x-app-code: QRACK`).
8. **Do not use `User.isPremium`** — legacy Discart field, unrelated to QRACK billing.

---

## Environment variables (QRACK app only)

Create `.env` / `.env.example` in the **mobile app repo**:

```env
# API (production)
EXPO_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
EXPO_PUBLIC_API_URL=https://www.discart.me

# Billing
EXPO_PUBLIC_BILLING_APP_CODE=QRACK

# Deep links — return from Stripe Checkout
EXPO_PUBLIC_APP_SCHEME=qrack
EXPO_PUBLIC_SITE_URL=qrack://

# Optional: force single plan code (must match backend seed)
EXPO_PUBLIC_BILLING_PLAN_CODE=pro_semiannual
```

### Deep link routes (must match `buildBillingUrl`)

| Purpose | Deep link |
|---------|-----------|
| Success after Stripe | `qrack://subscribe/success` |
| Canceled checkout | `qrack://subscribe/canceled` |
| Portal return | `qrack://settings/billing` |
| Pricing screen | `qrack://pricing` |

### `app.json` / `app.config.ts` (Expo)

```json
{
  "expo": {
    "scheme": "qrack",
    "ios": {
      "bundleIdentifier": "com.definedlab.qrack"
    },
    "android": {
      "package": "com.definedlab.qrack",
      "intentFilters": [
        {
          "action": "VIEW",
          "data": [{ "scheme": "qrack" }],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}
```

### Dependencies to add

```bash
npx expo install expo-web-browser expo-linking
# Use your existing GraphQL client (Apollo / urql / graphql-request)
```

---

## Plan catalog (do not hardcode price — load from API)

| Field | Value |
|-------|--------|
| `appCode` | `QRACK` |
| `planCode` | `pro_semiannual` |
| Display | **$20.00 / 6 months** |
| `interval` from API | `6month` |
| `amountCents` from API | `2000` |

Fallback display if API fails (dev only):

```typescript
export const QRACK_LAUNCH_PLAN = {
  code: 'pro_semiannual',
  amountCents: 2000,
  currency: 'usd',
  interval: '6month',
  name: 'QRACK Pro — 6 months',
} as const;
```

---

## GraphQL operations (copy entire block)

### Documents — `src/features/billing/billing.graphql.ts`

```typescript
import { gql } from '@apollo/client'; // adapt to your client

export const BILLING_PLANS = gql`
  query BillingPlans($appCode: String!) {
    billingPlans(appCode: $appCode) {
      id
      code
      name
      description
      interval
      amountCents
      currency
      sortOrder
    }
  }
`;

export const MY_BILLING_SUBSCRIPTION = gql`
  query MyBillingSubscription($appCode: String!) {
    myBillingSubscription(appCode: $appCode) {
      status
      isEntitled
      planCode
      currentPeriodStart
      currentPeriodEnd
      cancelAtPeriodEnd
      canceledAt
    }
  }
`;

export const QRACK_USAGE_SUMMARY = gql`
  query QrackUsageSummary {
    qrackUsageSummary {
      appCode
      isEntitled
      storages { used limit }
      containers { used limit }
      items { used limit }
      membersPerStorageLimit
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

### Checkout variables (exact)

```json
{
  "input": {
    "appCode": "QRACK",
    "planCode": "pro_semiannual",
    "successUrl": "qrack://subscribe/success",
    "cancelUrl": "qrack://subscribe/canceled"
  }
}
```

### Portal variables

```json
{
  "input": {
    "appCode": "QRACK",
    "returnUrl": "qrack://settings/billing"
  }
}
```

### Subscription status enum (for labels)

`ACTIVE` | `TRIALING` | `PAST_DUE` | `CANCELED` | `INCOMPLETE` | `UNPAID` | `PAUSED`

---

## TypeScript types — `src/features/billing/types.ts`

```typescript
export type BillingPlan = {
  id: number;
  code: string;
  name: string;
  description?: string | null;
  interval: string;
  amountCents?: number | null;
  currency: string;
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
  status: BillingSubscriptionStatus;
  isEntitled: boolean;
  planCode?: string | null;
  currentPeriodStart?: string | null;
  currentPeriodEnd?: string | null;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string | null;
};

export type ResourceUsage = {
  used: number;
  limit?: number | null;
};

export type QrackUsageSummary = {
  appCode: string;
  isEntitled: boolean;
  storages: ResourceUsage;
  containers: ResourceUsage;
  items: ResourceUsage;
  membersPerStorageLimit?: number | null;
};
```

---

## Shared lib

### `billing-config.ts`

```typescript
export function getBillingAppCode(): string {
  return (
    process.env.EXPO_PUBLIC_BILLING_APP_CODE ?? 'QRACK'
  ).trim().toUpperCase();
}

export function getDefaultPlanCode(): string {
  return (
    process.env.EXPO_PUBLIC_BILLING_PLAN_CODE ?? 'pro_semiannual'
  ).trim();
}

export function getSiteOrigin(): string {
  const raw = process.env.EXPO_PUBLIC_SITE_URL?.trim() ?? 'qrack://';
  return raw.replace(/\/$/, '');
}

/** Build deep link or web URL for Stripe return URLs. */
export function buildBillingUrl(path: string): string {
  const origin = getSiteOrigin();
  const cleanPath = path.replace(/^\//, '');
  if (origin.endsWith('://')) {
    return `${origin}${cleanPath}`;
  }
  if (origin.includes('://') && !origin.startsWith('http')) {
    return `${origin}/${cleanPath}`.replace(/([^:]\/)\/+/g, '$1');
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${normalized}`;
}

export const BILLING_ROUTES = {
  pricing: 'pricing',
  success: 'subscribe/success',
  canceled: 'subscribe/canceled',
  settings: 'settings/billing',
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

export function formatBillingInterval(interval: string): string {
  switch (interval) {
    case 'month':
      return 'month';
    case 'year':
      return 'year';
    case '6month':
      return '6 months';
    default:
      return interval;
  }
}

/** e.g. "$20.00 / 6 months" */
export function formatPlanLabel(
  plan: { amountCents?: number | null; currency: string; interval: string },
): string {
  const price = formatPlanPrice(plan.amountCents, plan.currency);
  return `${price} / ${formatBillingInterval(plan.interval)}`;
}
```

### `format-usage.ts`

```typescript
import type { ResourceUsage } from './types';

export function usagePercent(usage: ResourceUsage): number | null {
  if (usage.limit == null || usage.limit <= 0) return null;
  return Math.min(100, Math.round((usage.used / usage.limit) * 100));
}

export function usageLabel(usage: ResourceUsage, noun: string): string {
  if (usage.limit == null) return `${usage.used} ${noun}`;
  return `${usage.used} / ${usage.limit} ${noun}`;
}

export function isNearLimit(usage: ResourceUsage, threshold = 0.85): boolean {
  if (usage.limit == null) return false;
  return usage.used / usage.limit >= threshold;
}

export function isAtLimit(usage: ResourceUsage): boolean {
  if (usage.limit == null) return false;
  return usage.used >= usage.limit;
}

export function anyResourceNearLimit(
  usage: {
    storages: ResourceUsage;
    containers: ResourceUsage;
    items: ResourceUsage;
  },
): boolean {
  return (
    isNearLimit(usage.storages) ||
    isNearLimit(usage.containers) ||
    isNearLimit(usage.items)
  );
}
```

### `poll-entitlement.ts`

```typescript
export async function pollUntilEntitled(
  fetchSubscription: () => Promise<{ isEntitled?: boolean } | null | undefined>,
  opts: { maxAttempts?: number; intervalMs?: number } = {},
): Promise<boolean> {
  const { maxAttempts = 15, intervalMs = 2000 } = opts;
  for (let i = 0; i < maxAttempts; i++) {
    const sub = await fetchSubscription();
    if (sub?.isEntitled === true) return true;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  return false;
}
```

### `billing-errors.ts`

```typescript
export function isUpgradeRequiredError(error: unknown): boolean {
  const msg = extractErrorMessage(error);
  return (
    msg.includes('Upgrade to QRACK Pro') ||
    msg.includes('Free plan allows')
  );
}

export function extractErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    const gql = error as {
      graphQLErrors?: Array<{ message?: string }>;
      message?: string;
    };
    if (gql.graphQLErrors?.[0]?.message) return gql.graphQLErrors[0].message;
    if (gql.message) return gql.message;
  }
  if (error instanceof Error) return error.message;
  return String(error);
}
```

---

## Hooks

### `useQrackSubscription.ts`

```typescript
import { useQuery } from '@apollo/client';
import { useAuth } from '@/features/auth'; // match existing store
import {
  BILLING_PLANS,
  MY_BILLING_SUBSCRIPTION,
  QRACK_USAGE_SUMMARY,
} from '../billing.graphql';
import { getBillingAppCode } from '../billing-config';

export function useQrackSubscription() {
  const appCode = getBillingAppCode();
  const { isAuthenticated } = useAuth();

  const plansQuery = useQuery(BILLING_PLANS, {
    variables: { appCode },
    fetchPolicy: 'cache-and-network',
  });

  const subQuery = useQuery(MY_BILLING_SUBSCRIPTION, {
    variables: { appCode },
    skip: !isAuthenticated,
    fetchPolicy: 'cache-and-network',
  });

  const usageQuery = useQuery(QRACK_USAGE_SUMMARY, {
    skip: !isAuthenticated,
    fetchPolicy: 'cache-and-network',
  });

  const isEntitled = subQuery.data?.myBillingSubscription?.isEntitled === true;

  return {
    plans: plansQuery.data?.billingPlans ?? [],
    launchPlan:
      plansQuery.data?.billingPlans?.[0] ?? null,
    subscription: subQuery.data?.myBillingSubscription ?? null,
    usage: usageQuery.data?.qrackUsageSummary ?? null,
    isEntitled,
    loading: plansQuery.loading || subQuery.loading || usageQuery.loading,
    refetchAll: async () => {
      await Promise.all([subQuery.refetch(), usageQuery.refetch()]);
    },
  };
}
```

### `useCheckout.ts`

```typescript
import { useMutation } from '@apollo/client';
import * as WebBrowser from 'expo-web-browser';
import {
  buildBillingUrl,
  BILLING_ROUTES,
  getBillingAppCode,
  getDefaultPlanCode,
} from '../billing-config';
import { CREATE_BILLING_CHECKOUT_SESSION } from '../billing.graphql';

export function useCheckout() {
  const [mutate, { loading, error }] = useMutation(
    CREATE_BILLING_CHECKOUT_SESSION,
  );

  async function startCheckout(planCode = getDefaultPlanCode()) {
    const { data } = await mutate({
      variables: {
        input: {
          appCode: getBillingAppCode(),
          planCode,
          successUrl: buildBillingUrl(BILLING_ROUTES.success),
          cancelUrl: buildBillingUrl(BILLING_ROUTES.canceled),
        },
      },
    });

    const url = data?.createBillingCheckoutSession?.url;
    if (!url) throw new Error('Checkout URL missing from server');

    await WebBrowser.openBrowserAsync(url, {
      presentationStyle: WebBrowser.WebBrowserPresentationStyle.FULL_SCREEN,
      showInRecents: true,
    });
  }

  return { startCheckout, loading, error };
}
```

### `useBillingPortal.ts`

```typescript
import { useMutation } from '@apollo/client';
import * as WebBrowser from 'expo-web-browser';
import {
  buildBillingUrl,
  BILLING_ROUTES,
  getBillingAppCode,
} from '../billing-config';
import { CREATE_BILLING_PORTAL_SESSION } from '../billing.graphql';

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

    await WebBrowser.openBrowserAsync(url);
  }

  return { openPortal, loading, error };
}
```

### `useUpgradeGate.ts`

Call before create mutations:

```typescript
import type { QrackUsageSummary } from '../types';
import { isAtLimit } from '../format-usage';

type Resource = 'storages' | 'containers' | 'items';

export function canCreateResource(
  usage: QrackUsageSummary | null | undefined,
  resource: Resource,
): { allowed: boolean; message?: string } {
  if (!usage || usage.isEntitled) return { allowed: true };

  const map = {
    storages: { u: usage.storages, label: 'storage', max: 1 },
    containers: { u: usage.containers, label: 'container', max: 10 },
    items: { u: usage.items, label: 'item', max: 100 },
  };

  const { u, label, max } = map[resource];
  if (isAtLimit(u)) {
    return {
      allowed: false,
      message: `Free plan allows ${max} ${label}s. Upgrade to QRACK Pro for unlimited access.`,
    };
  }
  return { allowed: true };
}
```

---

## Deep link handler — `src/features/billing/linking.ts`

```typescript
import * as Linking from 'expo-linking';
import { BILLING_ROUTES } from './billing-config';

export function parseBillingDeepLink(url: string): 'success' | 'canceled' | 'settings' | null {
  const { path } = Linking.parse(url);
  if (!path) return null;
  if (path === BILLING_ROUTES.success || path.startsWith('subscribe/success')) {
    return 'success';
  }
  if (path === BILLING_ROUTES.canceled || path.startsWith('subscribe/canceled')) {
    return 'canceled';
  }
  if (path === BILLING_ROUTES.settings || path.startsWith('settings/billing')) {
    return 'settings';
  }
  return null;
}
```

Wire in root navigator / `App.tsx`:

```typescript
useEffect(() => {
  const sub = Linking.addEventListener('url', ({ url }) => {
    const route = parseBillingDeepLink(url);
    if (route === 'success') navigation.navigate('SubscribeSuccess');
    if (route === 'canceled') navigation.navigate('Pricing');
    if (route === 'settings') navigation.navigate('BillingSettings');
  });
  return () => sub.remove();
}, []);
```

Also handle cold start: `Linking.getInitialURL()`.

On **`SubscribeSuccess`** mount + **`AppState` active** (return from Safari): poll entitlement.

---

## Screens to implement

### 1. `PricingScreen` (`qrack://pricing`)

**UI:**
- Header: “QRACK Pro”
- Single card from `billingPlans[0]` or launch fallback
- Price: `formatPlanLabel(plan)` → **$20.00 / 6 months**
- Bullets: Unlimited storages, containers, items, team members
- CTA: **Subscribe — $20 / 6 months**
- Footer: “Secure payment by Stripe” + link Terms/Privacy
- If `isEntitled`: show “You’re on QRACK Pro” + button → Billing Settings

**Logic:**
- Not logged in → navigate to Login with `returnTo: Pricing`
- Logged in → `startCheckout('pro_semiannual')`

### 2. `SubscribeSuccessScreen` (`qrack://subscribe/success`)

**UI states:**
1. Loading: “Activating QRACK Pro…”
2. Success: “Welcome to QRACK Pro!” + Go to Dashboard
3. Timeout: “Payment received — activation may take a minute” + Retry + Open Settings

**Logic:**
```typescript
useFocusEffect(
  useCallback(() => {
    let cancelled = false;
    (async () => {
      const ok = await pollUntilEntitled(async () => {
        const { data } = await refetchSubscription();
        return data?.myBillingSubscription;
      });
      if (!cancelled) setStatus(ok ? 'success' : 'timeout');
      if (ok) await refetchAll(); // subscription + usage
    })();
    return () => { cancelled = true; };
  }, []),
);
```

### 3. `BillingSettingsScreen` (`qrack://settings/billing`)

Show when logged in:
- Plan: QRACK Pro — 6 months
- Status badge from `subscription.status`
- Renews: format `currentPeriodEnd`
- If `cancelAtPeriodEnd`: “Access until {date}”
- Button **Manage subscription** → `openPortal()` (disabled if never subscribed)
- If not entitled: **Upgrade** → Pricing

### 4. `UsageBanner` (Dashboard / Home)

Compact banner when `!isEntitled && anyResourceNearLimit(usage)`:
- Progress for containers (most visible metric)
- “Upgrade to Pro — $20 / 6 months”

### 5. `UpgradeModal` (global)

Triggered when:
- `useUpgradeGate` blocks create action
- GraphQL 403 with `isUpgradeRequiredError`

```typescript
UpgradeModal.show({
  title: 'Upgrade to QRACK Pro',
  message: '...',
  primaryAction: () => navigation.navigate('Pricing'),
});
```

### 6. `ProBadge` (header / profile)

Small “PRO” chip when `isEntitled`.

---

## Wire into existing QRACK flows

| Existing action | Before mutation | On 403 |
|-----------------|-----------------|--------|
| Create storage | `canCreateResource(usage, 'storages')` | UpgradeModal |
| Create container | `canCreateResource(usage, 'containers')` | UpgradeModal |
| Create item | `canCreateResource(usage, 'items')` | UpgradeModal |
| Add member | check `membersPerStorageLimit` | UpgradeModal |

**Global GraphQL error link** (recommended):

```typescript
if (isUpgradeRequiredError(error)) {
  showUpgradeModal({ message: extractErrorMessage(error) });
}
```

---

## Navigation entries

Add to drawer / settings / profile:

| Label | Screen |
|-------|--------|
| QRACK Pro | `PricingScreen` |
| Billing | `BillingSettingsScreen` |

Dashboard: `<UsageBanner />` below header when free tier.

---

## Auth (QRACK)

Login — send app context:

```graphql
mutation Login($user: LoginUserInput!) {
  login(user: $user) {
    token
    user { id email firstName lastName apps }
  }
}
```

Headers on all authenticated requests:

```typescript
{
  Authorization: `Bearer ${token}`,
  'x-app-code': 'QRACK',
}
```

Register:

```graphql
mutation Register($user: RegisterUserInput!) {
  register(user: $user, appCode: "QRACK") {
    success
    token
    requiresVerification
    user { id email apps }
  }
}
```

---

## File structure (create in QRACK app)

```
src/features/billing/
  billing.graphql.ts
  billing-config.ts
  billing-errors.ts
  format-money.ts
  format-usage.ts
  poll-entitlement.ts
  linking.ts
  types.ts
  hooks/
    useQrackSubscription.ts
    useCheckout.ts
    useBillingPortal.ts
    useUpgradeGate.ts
  components/
    UsageBanner.tsx
    UpgradeModal.tsx
    ProBadge.tsx
    PlanCard.tsx
  screens/
    PricingScreen.tsx
    SubscribeSuccessScreen.tsx
    BillingSettingsScreen.tsx
  index.ts
```

Register screens in navigator + deep links in `app.config.ts`.

---

## End-to-end flow

```
User (free) → Dashboard [UsageBanner 7/10 containers]
       │
       ├─ Create container at limit → UpgradeModal
       │
       └─ PricingScreen
              │
              startCheckout(pro_semiannual)
              │
              WebBrowser.openBrowserAsync(stripe checkout URL)
              │
              User pays (4242…) → Stripe redirects qrack://subscribe/success
              │
              App opens SubscribeSuccessScreen
              │
              poll myBillingSubscription.isEntitled (2–30s)
              refetch qrackUsageSummary
              │
              Dashboard — unlimited, UsageBanner hidden, ProBadge shown
```

---

## Cursor agent prompt (copy-paste into QRACK app repo)

```
Implement QRACK Pro billing in this mobile app following the backend spec:
boxhub-nest-api/docs/qrack-frontend-cursor-agent-billing.md

Backend is live at EXPO_PUBLIC_GRAPHQL_URL — DO NOT create new API endpoints.

PRODUCT:
- App code: QRACK
- Single launch plan: pro_semiannual — $20.00 USD every 6 months
- Free tier: 1 storage, 10 containers, 100 items, 1 member/storage
- Pro: unlimited (myBillingSubscription.isEntitled === true)

IMPLEMENT:

1. src/features/billing/ module per doc (graphql, config, hooks, components, screens)

2. GraphQL operations:
   - billingPlans(appCode: "QRACK")
   - myBillingSubscription(appCode: "QRACK")
   - qrackUsageSummary
   - createBillingCheckoutSession (planCode: pro_semiannual)
   - createBillingPortalSession

3. Screens + navigation:
   - PricingScreen — single plan card, Subscribe CTA
   - SubscribeSuccessScreen — poll isEntitled after Stripe return
   - BillingSettingsScreen — status, renewal, Manage subscription (portal)
   - UsageBanner on dashboard
   - UpgradeModal on limit / 403

4. Deep links (app.config scheme: qrack):
   - qrack://subscribe/success
   - qrack://subscribe/canceled
   - qrack://settings/billing
   - qrack://pricing
   Linking listener + cold start handling

5. Checkout: expo-web-browser openBrowserAsync(checkoutUrl) — NOT WebView
   successUrl/cancelUrl/returnUrl via buildBillingUrl()

6. Wire upgrade gates before createStorage, createContainer, createItem, addMemberToStorage

7. Auth: JWT + x-app-code: QRACK; register with appCode QRACK

SECURITY (mandatory):
- NO Stripe secret keys, price IDs, or Stripe.js in the app
- Entitlement ONLY from myBillingSubscription.isEntitled
- Do NOT use User.isPremium

ENV (.env.example):
EXPO_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
EXPO_PUBLIC_API_URL=https://www.discart.me
EXPO_PUBLIC_BILLING_APP_CODE=QRACK
EXPO_PUBLIC_APP_SCHEME=qrack
EXPO_PUBLIC_SITE_URL=qrack://
EXPO_PUBLIC_BILLING_PLAN_CODE=pro_semiannual

Match existing QRACK navigation, auth store, theme, and GraphQL client patterns.

Deliver: working upgrade flow with Stripe test card 4242424242424242,
success deep link + entitlement poll, usage banner, upgrade modal on limits.
```

---

## Test checklist (agent must verify)

- [ ] `billingPlans("QRACK")` → 1 plan, `pro_semiannual`, 2000 cents, interval `6month`
- [ ] `qrackUsageSummary` shows free limits when not Pro
- [ ] UsageBanner at ≥85% of any limit
- [ ] UpgradeModal blocks create at limit (UI) + 403 from API (fallback)
- [ ] Pricing → checkout opens Safari/browser with Stripe
- [ ] Test card `4242 4242 4242 4242` completes
- [ ] Deep link `qrack://subscribe/success` opens app
- [ ] Poll → `isEntitled: true` within ~30s
- [ ] Usage limits become `null` after Pro
- [ ] Create beyond free caps works when Pro
- [ ] Billing settings → portal opens in browser
- [ ] `cancelAtPeriodEnd` still entitled until period end
- [ ] Not logged in → Subscribe redirects to login first

---

## iOS App Store note

**Phase 1:** Stripe via external browser is acceptable for initial launch/testing.

**Phase 2:** Apple IAP on iOS — backend agent script: [`qrack-backend-cursor-agent-apple-iap.md`](./qrack-backend-cursor-agent-apple-iap.md)

After API lands, mobile agent:
- iOS: StoreKit 2 → `verifyAppleSubscription` → refetch `myBillingSubscription`
- Hide Stripe checkout on `Platform.OS === 'ios'`
- Android/web: keep Stripe
- Same entitlement: `isEntitled` + `qrackUsageSummary`

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Empty `billingPlans` | Backend: `STRIPE_PRICE_QRACK_PRO_SEMIANNUAL` + `npm run seed:billing-plans` |
| Paid but not Pro | Webhook — `stripe listen --forward-to localhost:3000/webhooks/stripe` |
| Deep link not opening app | Check `scheme` in app.config + rebuild |
| Portal error | User must complete checkout once (needs BillingCustomer) |
| 503 Stripe not configured | Backend missing `STRIPE_SECRET_KEY` |

---

## Backend ops reference (not in mobile app)

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_QRACK_PRO_SEMIANNUAL=price_...
QRACK_FRONTEND_URL=qrack://
```

Production webhook: `https://www.discart.me/webhooks/stripe`
