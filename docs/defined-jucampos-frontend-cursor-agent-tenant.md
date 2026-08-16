# Cursor Agent Script — Juliana Campos (`jucampos`) Tenant Isolation

Use this in the **Juliana Campos frontend** (`https://jucampos.vercel.app`) — a **white-label Defined backoffice + public site** that must **never** show Defined Lab data.

Backend org already exists after seed (`slug: jucampos`). **Do not create new API endpoints.**

---

## Read first

| Doc (in `boxhub-nest-api/docs/`) | Purpose |
|----------------------------------|---------|
| [`DEFINED_MULTI_TENANT.md`](./DEFINED_MULTI_TENANT.md) | Backend tenant model |
| [`defined-backoffice-frontend-cursor-agent-multi-tenant.md`](./defined-backoffice-frontend-cursor-agent-multi-tenant.md) | Org context + Apollo header (base implementation) |
| [`defined-backoffice-frontend-cursor-agent-instagram-integration.md`](./defined-backoffice-frontend-cursor-agent-instagram-integration.md) | Instagram manual feed |
| [`defined-jucampos-intake-frontend-cursor-agent.md`](./defined-jucampos-intake-frontend-cursor-agent.md) | Intake Identidade Visual + link público |
| [`defined-jucampos-blog-frontend-cursor-agent.md`](./defined-jucampos-blog-frontend-cursor-agent.md) | Marketing blog (public + CMS) |
| This file | **Lock app to `jucampos` org** — tenant isolation for Juliana |

---

## Problem

Defined is **multi-tenant**. Without frontend changes, a user who belongs to **both** orgs (or stale `localStorage`) may see **Defined Lab** clients/projects when using Juliana's site.

| Org | Slug | Who |
|-----|------|-----|
| Defined Lab | `defined-lab` | Your company (operator) |
| Juliana Campos | `jucampos` | Client — her CRM, her public site |

Juliana must **only** see org `jucampos`. Defined Lab data must never appear on `jucampos.vercel.app`.

---

## Backend (already done)

Seed creates both orgs:

```bash
JUCAMPOS_OWNER_EMAIL="hello@jucampos.com" npm run seed:defined-organizations
```

Also sets Defined Lab owner via `DEV_SEED_EMAIL`.

Public APIs use **slug**, not id:

- `GET /public/organizations/jucampos/instagram`
- Branding public portfolio by org slug (if wired)

GraphQL backoffice requires header:

`X-Defined-Organization-Id: <jucampos org id>`

---

## Environment variables (Juliana frontend)

Add to `.env` / Vercel project settings:

```env
# API (same as other Defined apps)
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql

# Tenant lock — CRITICAL for isolation
NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos

# Public marketing site (optional alias)
NEXT_PUBLIC_PUBLIC_ORG_SLUG=jucampos
```

**Do not set** `NEXT_PUBLIC_DEFINED_ORG_SLUG` on Defined Lab's own deployment (`defined.one` / internal backoffice).

---

## Hard constraints

1. **`NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos`** on every Juliana deployment (prod + preview).
2. After login, **always** resolve active org by slug — never pick `organizations[0]`.
3. **Hide workspace switcher** on this deployment (single-tenant white-label).
4. If user is **not** a member of `jucampos` → show access denied, do not fall back to another org.
5. Use **slug-scoped localStorage** so switching between Defined Lab and Juliana in the same browser does not leak context.
6. Public pages (`/`, `/trabalho`, etc.) use slug `jucampos` for public API calls — no auth header.
7. Do not refactor unrelated layout/branding — Juliana's design stays as-is.

---

## Architecture

```mermaid
flowchart TD
  Env[NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos] --> Login[User logs in]
  Login --> Fetch[myDefinedOrganizations]
  Fetch --> Match[Find org where slug === jucampos]
  Match -->|found| Lock[Set activeOrganizationId + header]
  Match -->|missing| Deny[403 — not a member]
  Lock --> CRM[Clients / projects scoped to jucampos only]
  Lock --> Public[Public site uses slug jucampos]
```

---

## Step 1 — Slug-scoped storage key

Replace global `defined.activeOrganizationId` with slug-scoped key on this deployment:

```typescript
// src/features/defined/config/tenant.ts

export const TENANT_ORG_SLUG =
  process.env.NEXT_PUBLIC_DEFINED_ORG_SLUG?.trim() || null;

export function getDefinedOrgStorageKey(): string {
  if (TENANT_ORG_SLUG) {
    return `defined.activeOrganizationId.${TENANT_ORG_SLUG}`;
  }
  return 'defined.activeOrganizationId';
}
```

Use `getDefinedOrgStorageKey()` everywhere the multi-tenant doc mentions `STORAGE_KEY`.

---

## Step 2 — Resolve org by slug (not first item)

Update `DefinedOrganizationProvider` refresh logic:

```typescript
function resolveActiveOrganization(
  list: DefinedOrganization[],
  storedId: number | null,
): DefinedOrganization | null {
  const lockedSlug = TENANT_ORG_SLUG;

  // White-label: must match slug
  if (lockedSlug) {
    const tenantOrg = list.find((o) => o.slug === lockedSlug) ?? null;
    if (!tenantOrg) {
      return null; // triggers access denied UI
    }
    return tenantOrg;
  }

  // Multi-org backoffice (Defined Lab internal)
  if (storedId && list.some((o) => o.id === storedId)) {
    return list.find((o) => o.id === storedId) ?? null;
  }
  return list[0] ?? null;
}
```

On successful resolve, persist **only** the matched org id:

```typescript
const org = resolveActiveOrganization(list, storedId);
if (!org && TENANT_ORG_SLUG) {
  // User logged in but not member of jucampos
  setAccessDenied(true);
  return;
}
setActiveOrganizationId(org.id);
localStorage.setItem(getDefinedOrgStorageKey(), String(org.id));
```

---

## Step 3 — Access denied screen

When `TENANT_ORG_SLUG` is set and user has no membership:

```
Você não tem acesso ao workspace Juliana Campos.
Peça um convite ao administrador ou entre com outra conta.
```

- Do **not** show workspace switcher
- Do **not** default to another org
- Optional: link to logout

---

## Step 4 — Hide workspace switcher

```typescript
// In header / sidebar
const showWorkspaceSwitcher = !TENANT_ORG_SLUG && organizations.length > 1;
```

Juliana's deployment: switcher never visible.

---

## Step 5 — Apollo link

Use slug-scoped storage in the org link (from multi-tenant doc):

```typescript
import { getDefinedOrgStorageKey, TENANT_ORG_SLUG } from '../config/tenant';

export const definedOrganizationLink = new ApolloLink((operation, forward) => {
  // ... skip list unchanged ...

  const raw = localStorage.getItem(getDefinedOrgStorageKey());
  const orgId = raw ? Number(raw) : NaN;

  if (TENANT_ORG_SLUG && (!Number.isFinite(orgId) || orgId <= 0)) {
    // Block scoped ops until org resolved — avoids sending wrong/missing header
    console.warn('[Defined] Missing tenant org id for', TENANT_ORG_SLUG);
  }

  if (Number.isFinite(orgId) && orgId > 0) {
    operation.setContext(({ headers = {} }) => ({
      headers: {
        ...headers,
        'X-Defined-Organization-Id': String(orgId),
      },
    }));
  }

  return forward(operation);
});
```

---

## Step 6 — Public site slug

Centralize public org slug:

```typescript
// src/lib/public-org.ts
export const PUBLIC_ORG_SLUG =
  process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG?.trim() ||
  process.env.NEXT_PUBLIC_DEFINED_ORG_SLUG?.trim() ||
  'jucampos';
```

Use for:

```typescript
fetchPublicInstagramFeed(PUBLIC_ORG_SLUG);
// GET /public/organizations/jucampos/instagram
```

Branding public portfolio queries — same slug.

Backoffice routes (`/defined/clients`, etc.) use **organization id** via header, not slug.

---

## Step 7 — Optional org display in UI

Show tenant name in backoffice header (read-only):

```typescript
{activeOrganization?.name} // "Juliana Campos"
```

No dropdown to switch to Defined Lab.

---

## Server / VPS checklist

After deploy, on VPS:

```bash
cd /home/boxhub/boxhub-api
JUCAMPOS_OWNER_EMAIL="email-da-juliana@..." npm run seed:defined-organizations
```

Juliana must **register/login** with that email before seed grants OWNER.

Carlos (Defined Lab) should **not** be auto-added to `jucampos` unless you intentionally invite via `addDefinedOrganizationMember`.

---

## Testing checklist

### Isolation

- [ ] Login as Juliana on `jucampos.vercel.app` → sees **empty or jucampos-only** clients
- [ ] No Defined Lab client names appear
- [ ] `localStorage` key is `defined.activeOrganizationId.jucampos`
- [ ] Network tab: every GraphQL request has `X-Defined-Organization-Id` = jucampos org id

### Access control

- [ ] User with only `defined-lab` membership → access denied on Juliana site
- [ ] User with both memberships on Juliana site → still locked to `jucampos` only

### Public

- [ ] Homepage Instagram section calls `/public/organizations/jucampos/instagram`
- [ ] Branding portfolio (if any) uses slug `jucampos`

### Regression (Defined Lab deployment)

- [ ] `defined.one` without `NEXT_PUBLIC_DEFINED_ORG_SLUG` → workspace switcher works
- [ ] Can still switch between orgs on internal backoffice

---

## Copy-paste agent prompt

```
Implement tenant isolation for Juliana Campos frontend (jucampos.vercel.app).

Read from boxhub-nest-api/docs/:
1) defined-jucampos-frontend-cursor-agent-tenant.md (this spec)
2) defined-backoffice-frontend-cursor-agent-multi-tenant.md (base org context)
3) DEFINED_MULTI_TENANT.md

Requirements:
- Set NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos on this Vercel project
- After login, resolve org by slug jucampos — never use organizations[0]
- Hide workspace switcher on this deployment
- If user is not member of jucampos → access denied (no fallback)
- Slug-scoped localStorage key for organization id
- Apollo link sends X-Defined-Organization-Id for all scoped GraphQL ops
- Public site uses slug jucampos for /public/organizations/:slug/* APIs
- Do not show Defined Lab data under any circumstance
```

---

## Related seeds

| Command | Purpose |
|---------|---------|
| `npm run seed:defined-organizations` | Creates `defined-lab` + `jucampos` + owners |

| Env var | Org | Role |
|---------|-----|------|
| `DEV_SEED_EMAIL` | `defined-lab` | OWNER |
| `JUCAMPOS_OWNER_EMAIL` | `jucampos` | OWNER |
