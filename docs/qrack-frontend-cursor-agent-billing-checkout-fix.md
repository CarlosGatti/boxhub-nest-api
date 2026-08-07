# Cursor Agent Script — Fix QRACK Subscribe Bad Request (Stripe Checkout)

Use this when **`createBillingCheckoutSession` returns 400 Bad Request** on Subscribe ($20 / 6 months) in the Expo QRACK app.

Backend reference: `src/core/billing/` + [`qrack-frontend-cursor-agent-billing.md`](./qrack-frontend-cursor-agent-billing.md)

---

## Symptom

User taps **Subscribe** → GraphQL mutation fails with **400 Bad Request** (or GraphQL error with `Bad Request`).

Stripe Dashboard product/price looks correct — problem is almost always **request payload** or **redirect URLs**, not the Stripe UI config.

---

## Root causes (check in order)

| # | Cause | HTTP | How to confirm |
|---|--------|------|----------------|
| **1** | **`successUrl` / `cancelUrl` use `qrack://`** | 400 | Stripe **only accepts `http://` or `https://`** — rejects custom schemes |
| **2** | Wrong **`planCode`** (e.g. `pro_monthly` instead of `pro_semiannual`) | 404 | Message: plan not found |
| **3** | Plan **inactive** / missing `stripePriceId` on backend | 400 | Message: not configured for Stripe |
| **4** | **No JWT** / expired token | 401 | Not Bad Request — fix auth first |
| **5** | Stripe **test price** + **live secret key** (or vice versa) | 400 | Stripe message: No such price |
| **6** | Price is **one-time** but API uses `mode: subscription` | 400 | Stripe: price type mismatch |

**Most common in Expo apps: #1** — doc previously suggested `EXPO_PUBLIC_SITE_URL=qrack://` for checkout URLs. That breaks Stripe.

---

## Correct architecture (mobile)

```
App calls createBillingCheckoutSession with HTTPS URLs
       │
       ▼
Stripe Checkout (Safari) — payment OK
       │
       ▼
Browser opens https://your-site.com/qrack/billing/success
       │
       ▼
Static page redirects to qrack://subscribe/success (deep link)
       │
       ▼
App SubscribeSuccess screen → poll myBillingSubscription.isEntitled
```

**Never pass `qrack://` directly to Stripe.**

---

## Fix 1 — Environment (Expo app)

```env
EXPO_PUBLIC_GRAPHQL_URL=http://192.168.0.106:3000/graphql
EXPO_PUBLIC_API_URL=http://192.168.0.106:3000
EXPO_PUBLIC_BILLING_APP_CODE=QRACK
EXPO_PUBLIC_BILLING_PLAN_CODE=pro_semiannual

# HTTPS base for Stripe redirect URLs (NOT qrack://)
EXPO_PUBLIC_BILLING_WEB_URL=https://defined-lab.com/qrack/billing

# Deep link for in-app navigation AFTER https redirect page
EXPO_PUBLIC_APP_SCHEME=qrack
```

Production:

```env
EXPO_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
EXPO_PUBLIC_BILLING_WEB_URL=https://defined-lab.com/qrack/billing
```

---

## Fix 2 — `billing-config.ts` (replace deep-link checkout URLs)

```typescript
/** HTTPS URLs for Stripe Checkout (required by Stripe API). */
export function getBillingWebBase(): string {
  const raw =
    process.env.EXPO_PUBLIC_BILLING_WEB_URL?.trim() ||
    process.env.EXPO_PUBLIC_SITE_URL?.trim() ||
    '';
  if (!raw.startsWith('http://') && !raw.startsWith('https://')) {
    throw new Error(
      'EXPO_PUBLIC_BILLING_WEB_URL must be https://... for Stripe checkout',
    );
  }
  return raw.replace(/\/$/, '');
}

export function buildStripeCheckoutUrl(path: string): string {
  const base = getBillingWebBase();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function getDefaultPlanCode(): string {
  return (
    process.env.EXPO_PUBLIC_BILLING_PLAN_CODE ?? 'pro_semiannual'
  ).trim();
}

export function getBillingAppCode(): string {
  return (process.env.EXPO_PUBLIC_BILLING_APP_CODE ?? 'QRACK')
    .trim()
    .toUpperCase();
}

/** Deep links — in-app navigation only, NOT for Stripe. */
export function buildAppDeepLink(path: string): string {
  const scheme = process.env.EXPO_PUBLIC_APP_SCHEME ?? 'qrack';
  const clean = path.replace(/^\//, '');
  return `${scheme}://${clean}`;
}
```

---

## Fix 3 — `useCheckout.ts` (correct mutation variables)

```typescript
import { useMutation } from '@apollo/client';
import * as WebBrowser from 'expo-web-browser';
import { CREATE_BILLING_CHECKOUT_SESSION } from '../billing.graphql';
import {
  buildStripeCheckoutUrl,
  getBillingAppCode,
  getDefaultPlanCode,
} from '../billing-config';

export function useCheckout() {
  const [mutate, { loading, error }] = useMutation(
    CREATE_BILLING_CHECKOUT_SESSION,
  );

  async function startCheckout(planCode = getDefaultPlanCode()) {
    const { data, errors } = await mutate({
      variables: {
        input: {
          appCode: getBillingAppCode(),
          planCode, // MUST be "pro_semiannual"
          successUrl: buildStripeCheckoutUrl('/success'),
          cancelUrl: buildStripeCheckoutUrl('/canceled'),
        },
      },
    });

    if (errors?.length) {
      throw new Error(errors[0].message);
    }

    const url = data?.createBillingCheckoutSession?.url;
    if (!url) {
      throw new Error('Checkout URL missing from server');
    }

    await WebBrowser.openBrowserAsync(url);
  }

  return { startCheckout, loading, error };
}
```

### Exact URLs sent to backend (example)

```json
{
  "input": {
    "appCode": "QRACK",
    "planCode": "pro_semiannual",
    "successUrl": "https://defined-lab.com/qrack/billing/success",
    "cancelUrl": "https://defined-lab.com/qrack/billing/canceled"
  }
}
```

---

## Fix 4 — HTTPS redirect pages (host on defined-lab.com or Vercel)

Create two minimal static HTML pages:

### `/qrack/billing/success/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>QRACK Pro — Success</title>
  <script>
    window.location.replace('qrack://subscribe/success');
    setTimeout(function () {
      document.getElementById('msg').textContent =
        'Payment complete. Open the QRACK app to continue.';
    }, 1500);
  </script>
</head>
<body>
  <p id="msg">Returning to QRACK…</p>
</body>
</html>
```

### `/qrack/billing/canceled/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>QRACK — Canceled</title>
  <script>
    window.location.replace('qrack://subscribe/canceled');
  </script>
</head>
<body>
  <p>Checkout canceled. Returning to QRACK…</p>
</body>
</html>
```

Until these pages exist, use a temporary Vercel/Netlify deploy or any **https** URL you control.

---

## Fix 5 — JWT on mutation

Checkout requires auth. Ensure Apollo/fetch client sends:

```typescript
headers: {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json',
  'x-app-code': 'QRACK',
}
```

If token missing → **401**, not 400.

---

## Fix 6 — Verify backend plan is active

On the machine running the API:

```bash
npm run seed:billing-plans
```

Requires in backend `.env`:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_QRACK_PRO_SEMIANNUAL=price_...
```

GraphQL sanity check:

```graphql
query {
  billingPlans(appCode: "QRACK") {
    code
    active
    amountCents
    interval
  }
}
```

Expected: one plan `pro_semiannual`, `active: true`, `amountCents: 2000`.

If empty → backend env/seed issue (not frontend).

---

## Fix 7 — Stripe price must be recurring subscription

In Stripe Dashboard, the $20 / 6 months price must be:

- Type: **Recurring**
- Interval: **Every 6 months**
- **Not** one-time payment

Backend uses `mode: 'subscription'`. One-time prices cause Stripe 400.

---

## Error message decoder

| GraphQL / API message | Fix |
|---------------------|-----|
| `successUrl must use http:// or https://` | Stop using `qrack://` in checkout mutation |
| `Plan pro_semiannual not found` | Use correct planCode; run seed |
| `not configured for Stripe (missing stripePriceId)` | Backend env + `seed:billing-plans` |
| `Stripe checkout failed: No such price` | Test/live key mismatch or wrong price ID |
| `Stripe checkout failed: Invalid URL` | HTTPS URLs only |
| `Stripe is not configured` | Backend missing `STRIPE_SECRET_KEY` |

Log full error in dev:

```typescript
catch (e) {
  console.error('[checkout]', JSON.stringify(e, null, 2));
  const msg = e?.graphQLErrors?.[0]?.message ?? e.message;
  Alert.alert('Subscribe failed', msg);
}
```

---

## SubscribeSuccess screen (after https redirect → deep link)

When app opens via `qrack://subscribe/success`:

1. Do **not** assume payment succeeded from URL alone
2. Poll `myBillingSubscription(appCode: "QRACK")` until `isEntitled === true`
3. Refetch `qrackUsageSummary`

```typescript
useFocusEffect(
  useCallback(() => {
    void pollUntilEntitled(async () => {
      const { data } = await refetchSubscription();
      return data?.myBillingSubscription;
    });
  }, []),
);
```

---

## Manual test (GraphQL Playground)

1. Login → copy JWT
2. Headers: `{ "Authorization": "Bearer TOKEN" }`
3. Mutation:

```graphql
mutation {
  createBillingCheckoutSession(input: {
    appCode: "QRACK"
    planCode: "pro_semiannual"
    successUrl: "https://defined-lab.com/qrack/billing/success"
    cancelUrl: "https://defined-lab.com/qrack/billing/canceled"
  }) {
    url
  }
}
```

If this returns a `url` → backend OK; fix Expo app variables to match.

If 400 with `qrack://` in variables → confirms root cause.

---

## Cursor agent prompt (copy-paste — Expo QRACK app)

```
Fix Subscribe 400 Bad Request on Stripe checkout per
boxhub-nest-api/docs/qrack-frontend-cursor-agent-billing-checkout-fix.md

Problem: createBillingCheckoutSession fails because successUrl/cancelUrl
use qrack:// — Stripe requires https:// URLs.

Implement:

1. Add EXPO_PUBLIC_BILLING_WEB_URL (https) to .env.example
   - Dev/prod: https://defined-lab.com/qrack/billing (or deployed static pages)

2. Replace buildBillingUrl() for checkout with buildStripeCheckoutUrl():
   - successUrl: {BILLING_WEB_URL}/success
   - cancelUrl: {BILLING_WEB_URL}/canceled
   - planCode: pro_semiannual (from EXPO_PUBLIC_BILLING_PLAN_CODE)
   - appCode: QRACK

3. Keep buildAppDeepLink() only for in-app navigation (Linking), NOT Stripe.

4. useCheckout: open WebBrowser with returned url; surface GraphQL error message in Alert.

5. SubscribeSuccess: handle qrack://subscribe/success deep link + poll isEntitled.

6. Remove any hardcoded pro_monthly / pro_yearly plan codes.

7. Ensure Authorization Bearer JWT on checkout mutation.

Optional: add static redirect HTML pages on defined-lab.com/qrack/billing/success
and /canceled that redirect to qrack://subscribe/success|canceled.

Test: Playground mutation with https URLs succeeds → app Subscribe opens Stripe
→ test card 4242… → https success page → app deep link → isEntitled true.
```

---

## Checklist

- [ ] `successUrl` / `cancelUrl` are **https://** (not `qrack://`)
- [ ] `planCode` = **`pro_semiannual`**
- [ ] `appCode` = **`QRACK`**
- [ ] JWT attached to mutation
- [ ] `billingPlans("QRACK")` returns active plan
- [ ] Backend `STRIPE_PRICE_QRACK_PRO_SEMIANNUAL` set + seed run
- [ ] Stripe price is **recurring 6 months**
- [ ] HTTPS redirect pages deployed
- [ ] Deep link handler for `subscribe/success` polls entitlement
