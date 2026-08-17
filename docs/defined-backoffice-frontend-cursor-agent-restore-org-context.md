# Cursor Agent Script — Defined Frontend: Restore Organization Context (like jucampos)

**Target repo:** `defined-website` (Defined Lab — `defined-lab.com` / `defined.one`)  
**Do NOT modify:** `jucampos` (Juliana white-label prototype)  
**Backend:** already live in `boxhub-nest-api` — **no new endpoints**

---

## Why Defined Lab is broken

After multi-tenant org support, the Defined frontend was changed incorrectly:

| Wrong pattern (current defined-website) | Correct pattern (working in jucampos) |
|-----------------------------------------|----------------------------------------|
| `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID` pinned at build time | **Never** pin numeric org id in env |
| Layout blocks UI with “workspace is not pinned” if env empty | Resolve org **at runtime** after login |
| `getActiveOrganizationId()` = env first, then localStorage | Active id = **localStorage only** (after discovery) |
| Public GraphQL sends `X-Defined-Organization-Id` | Public uses **`organizationSlug`** arg — **no** org auth header |
| `myDefinedOrganizations` may send org header | Discovery must **`skipOrgHeader`** |
| Fear of jucampos leaking → hardcoded Defined id | Prefer slug `defined-lab` among memberships |

**Same API serves both apps.** Isolation is by **runtime membership + header/slug**, not by baking an id into Defined’s env.

Juliana uses:

```env
NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos   # white-label lock by SLUG
```

Defined Lab must:

```env
# NO NEXT_PUBLIC_DEFINED_ORGANIZATION_ID
# NO NEXT_PUBLIC_DEFINED_ORG_SLUG
```

---

## Read first

| Doc | Purpose |
|-----|---------|
| `boxhub-nest-api/docs/DEFINED_MULTI_TENANT.md` | Backend tenant model |
| `boxhub-nest-api/docs/defined-backoffice-frontend-cursor-agent-multi-tenant.md` | Workspace switcher + header |
| `boxhub-nest-api/docs/defined-jucampos-frontend-cursor-agent-tenant.md` | Juliana-only (reference — do **not** copy lock to Defined) |
| This file | Full restore implementation for Defined Lab |

### Reference implementation (read-only — jucampos)

Copy **patterns**, adapt paths to defined-website conventions (`src/lib/defined-backoffice/…`, shadcn, toast).

| Concern | jucampos path |
|---------|---------------|
| Org provider | `src/features/defined/context/organization-context.tsx` |
| GraphQL + SKIP_ORG_OPS + header | `src/features/defined/api/graphql.ts` |
| Tenant lock (Juliana only) | `src/features/defined/config/tenant.ts` |
| Gate layout | `src/app/defined/layout.tsx` |
| Shell switcher | `src/features/defined/components/DefinedShell.tsx` |

---

## Product rules (final)

```mermaid
flowchart TD
  Login[User logs in on defined-lab.com] --> Discover[myDefinedOrganizations WITHOUT org header]
  Discover --> Prefer{Stored id still in list?}
  Prefer -->|yes| UseStored[Use stored id]
  Prefer -->|no| PreferLab{Has slug defined-lab?}
  PreferLab -->|yes| UseLab[Use defined-lab]
  PreferLab -->|no| UseFirst[Use list0 only if length===1 else show picker]
  UseStored --> Persist[localStorage defined.activeOrganizationId]
  UseLab --> Persist
  UseFirst --> Persist
  Persist --> Header[All other auth GraphQL: X-Defined-Organization-Id]
```

| Deploy | Env | Resolve | Switcher |
|--------|-----|---------|----------|
| Defined Lab | No org slug/id env | stored → prefer `defined-lab` → single membership | Yes if 2+ orgs |
| Juliana | `NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos` | slug match only | Hidden |

---

## Hard constraints

1. **Remove** `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID` from code, `.env.example`, Vercel docs, and UI error copy.
2. **Do not** set `NEXT_PUBLIC_DEFINED_ORG_SLUG` on Defined Lab.
3. **Do not** change `jucampos`.
4. Prefer slug `defined-lab` so users who also belong to `jucampos` do not land on Juliana’s CRM by accident.
5. Public portfolio: scope with `organizationSlug: "defined-lab"` (or `NEXT_PUBLIC_PUBLIC_ORG_SLUG` defaulting to `defined-lab`) — **never** require numeric env id for public pages.
6. Reuse existing UI (DefinedShell, shadcn, toast). No global redesign.
7. Preserve CRM / proposals / invoices / branding that already worked before the bad pin.

---

## Target files in defined-website

| File | Action |
|------|--------|
| `src/lib/defined-backoffice/organization.ts` | Rewrite — remove pin; add resolve like jucampos (Defined Lab variant) |
| `src/lib/defined-backoffice/graphql.ts` | Add `skipOrgHeader` / `SKIP_ORG_OPS`; header from stored id only; fix public GraphQL |
| `src/app/[locale]/(main)/defined/layout.tsx` | Provider + gate like jucampos; remove “not pinned” screen |
| `src/components/defined/defined-shell.tsx` (or equivalent) | Optional workspace switcher when `orgs.length > 1` |
| `.env.example` | Remove `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID`; document correct vars only |
| Public branding fetchers | Pass `organizationSlug: "defined-lab"` |

---

## Step 0 — Env (Defined Lab)

`.env.local` / Vercel:

```env
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_SITE_URL=https://defined-lab.com

# Optional: public portfolio slug (NOT numeric id)
NEXT_PUBLIC_PUBLIC_ORG_SLUG=defined-lab
```

**Delete:**

```env
NEXT_PUBLIC_DEFINED_ORGANIZATION_ID=
NEXT_PUBLIC_DEFINED_ORG_SLUG=
```

Update `.env.example` to match. After Vercel change: **Redeploy**.

---

## Step 1 — Rewrite `organization.ts`

Replace pin-based API with runtime storage + resolve helpers.

```typescript
const ACTIVE_ORG_STORAGE_KEY = "defined.activeOrganizationId"
const ACTIVE_ORG_META_KEY = "defined.activeOrganization"
const PREFERRED_SITE_SLUG = "defined-lab"

export const MY_DEFINED_ORGANIZATIONS_QUERY = `
query MyDefinedOrganizations {
  myDefinedOrganizations {
    id
    name
    slug
    myRole
  }
}
`

export type DefinedOrganization = {
  id: string | number
  name?: string | null
  slug?: string | null
  myRole?: string | null
}

export function getStoredOrganizationId(): string | null {
  if (typeof window === "undefined") return null
  try {
    const value = window.localStorage.getItem(ACTIVE_ORG_STORAGE_KEY)
    return value?.trim() || null
  } catch {
    return null
  }
}

/** Only localStorage — NEVER process.env org id */
export function getActiveOrganizationId(): string | null {
  return getStoredOrganizationId()
}

export function setStoredOrganizationId(id: string | number | null): void {
  if (typeof window === "undefined") return
  try {
    if (id == null || String(id).trim() === "") {
      window.localStorage.removeItem(ACTIVE_ORG_STORAGE_KEY)
    } else {
      window.localStorage.setItem(ACTIVE_ORG_STORAGE_KEY, String(id).trim())
    }
    window.dispatchEvent(new CustomEvent("defined:organization-changed"))
  } catch {
    /* ignore */
  }
}

export function setActiveOrganization(org: DefinedOrganization | null): void {
  // keep optional meta JSON for UI
  // then setStoredOrganizationId(org?.id ?? null)
}

/**
 * Defined Lab resolve (NOT Juliana lock):
 * 1) stored id if still a member
 * 2) else org with slug === "defined-lab"
 * 3) else if exactly one membership → that org
 * 4) else null (UI must ask user to pick / show empty)
 */
export function resolveDefinedOrganization(
  list: DefinedOrganization[],
  storedId: string | null = getStoredOrganizationId(),
): DefinedOrganization | null {
  if (!list.length) return null
  if (storedId && list.some((o) => String(o.id) === String(storedId))) {
    return list.find((o) => String(o.id) === String(storedId)) ?? null
  }
  const lab = list.find((o) => (o.slug || "").toLowerCase() === PREFERRED_SITE_SLUG)
  if (lab) return lab
  if (list.length === 1) return list[0] ?? null
  return null
}

// REMOVE entirely:
// - getDefaultOrganizationId
// - getSiteOrganizationId
// - any NEXT_PUBLIC_DEFINED_ORGANIZATION_ID reads
```

---

## Step 2 — Fix `definedGraphQL` (mirror jucampos)

In `src/lib/defined-backoffice/graphql.ts`:

```typescript
const SKIP_ORG_OPS = new Set([
  "MyDefinedOrganizations",
  "DefinedOrganization",
  "CreateDefinedOrganization",
  "AddDefinedOrganizationMember",
  "DefinedIntakeTemplate",
  "Login",
  "Register",
  "VerifyEmail",
  "ResendVerificationEmail",
  "RequestPasswordReset",
  "ResetPassword",
  "Me",
  "UpdateUser",
])

function extractOperationName(query: string): string | null {
  const match = query.match(/\b(?:query|mutation)\s+([A-Za-z0-9_]+)/)
  return match?.[1] ?? null
}

export async function definedGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>,
  options?: { skipOrgHeader?: boolean },
): Promise<T> {
  const opName = extractOperationName(query)
  const skipOrg =
    options?.skipOrgHeader || (opName ? SKIP_ORG_OPS.has(opName) : false)
  const organizationId = skipOrg ? null : getActiveOrganizationId()

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }
  const token = getBearerToken()
  if (token) headers.Authorization = `Bearer ${token}`
  if (organizationId) headers["X-Defined-Organization-Id"] = String(organizationId)

  // ... fetch + error handling (keep existing auth redirects)
  // Map "organizationId is required" → "Workspace not loaded. Refresh and try again."
}
```

### Public GraphQL — critical fix

**Wrong today:** send `X-Defined-Organization-Id` / require env id.

**Correct:**

```typescript
export async function definedPublicGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  // NO Authorization
  // NO X-Defined-Organization-Id
  // Pass organizationSlug in variables from caller
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  })
  // ...
}
```

Public branding callers:

```typescript
const organizationSlug =
  process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG?.trim() || "defined-lab"

await definedPublicGraphQL(DEFINED_PUBLIC_BRANDING_PROJECTS_QUERY, {
  organizationSlug,
  featuredOnly: false,
  take: 24,
})
```

If GraphQL documents lack `$organizationSlug`, add it to match backend (same as jucampos `public-branding.ts`).

---

## Step 3 — Organization provider + layout gate

Implement a React context (new file OK):

`src/lib/defined-backoffice/organization-context.tsx`  
or `src/components/defined/organization-provider.tsx`

Pattern from jucampos `organization-context.tsx`, adapted:

```typescript
async function refreshOrganizations() {
  setIsLoading(true)
  try {
    const data = await definedGraphQL<{
      myDefinedOrganizations: DefinedOrganization[]
    }>(MY_DEFINED_ORGANIZATIONS_QUERY, undefined, { skipOrgHeader: true })

    const list = data.myDefinedOrganizations ?? []
    setOrganizations(list)

    const org = resolveDefinedOrganization(list, getStoredOrganizationId())
    if (org) {
      setActiveOrganization(org)
      setActiveOrganizationIdState(Number(org.id) || (org.id as any))
    } else {
      setActiveOrganization(null)
      setStoredOrganizationId(null)
    }
  } finally {
    setIsLoading(false)
  }
}
```

### `defined/layout.tsx`

Replace pin / “not pinned” UI with:

1. Wrap children in `DefinedOrganizationProvider`
2. Auth check (existing)
3. While `isLoading` → “Loading workspace…”
4. If `organizations.length === 0` → “You are not a member of any Defined organization”
5. If multiple orgs and no active id → show simple picker **or** force resolve via preferred slug (should usually resolve to `defined-lab`)
6. If `!activeOrganizationId` → do not render CRM children
7. **Never** mention `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID`

---

## Step 4 — Workspace switcher (Defined Lab only)

In `DefinedShell` / header:

```typescript
const { organizations, activeOrganization, setActiveOrganizationId } = useDefinedOrganization()
const showSwitcher = organizations.length > 1

// on change:
setActiveOrganizationId(nextId)
// then router.refresh() or reload lists
```

Do **not** hide the switcher on Defined Lab.

---

## Step 5 — Smoke tests (must pass)

### Console (logged in on defined-lab.com)

```js
// After fix + reload:
localStorage.getItem("defined.activeOrganizationId") // non-null numeric string

fetch("https://www.discart.me/graphql", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer " + (localStorage.getItem("token") || localStorage.getItem("accessToken")),
  },
  body: JSON.stringify({ query: "{ myDefinedOrganizations { id name slug } }" }),
}).then(r => r.json()).then(console.log)
```

### Network → GraphQL

- `MyDefinedOrganizations`: **no** `x-defined-organization-id`
- `definedClients` / proposals / branding: **has** `x-defined-organization-id`
- Response body: no `"organizationId is required"`

### Functional

- [ ] `/defined` loads clients/projects again
- [ ] User in both Defined Lab + jucampos defaults to **Defined Lab** on this site
- [ ] Switcher can change workspace if 2+ orgs
- [ ] Public `/branding/projects` lists Defined Lab cases (via slug), not Juliana’s
- [ ] No UI asking for `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID`

---

## Acceptance checklist

- [ ] `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID` removed from code + `.env.example`
- [ ] `getDefaultOrganizationId` / `getSiteOrganizationId` removed
- [ ] `SKIP_ORG_OPS` includes `MyDefinedOrganizations`
- [ ] Auth GraphQL sends header from `defined.activeOrganizationId` only
- [ ] Public GraphQL does **not** send org auth header; uses `organizationSlug`
- [ ] Layout waits for discovery; no “workspace not pinned” dead-end
- [ ] Prefer `defined-lab` slug when resolving
- [ ] jucampos repo untouched
- [ ] Lint/build pass

---

## Copy-paste prompt for Cursor (open in **defined-website**)

```md
Restore Defined Lab organization context. Same API as jucampos; do NOT edit the jucampos repo.

Read and follow exactly:
boxhub-nest-api/docs/defined-backoffice-frontend-cursor-agent-restore-org-context.md

Problem:
- This site broke after multi-tenant orgs.
- Wrong pattern: NEXT_PUBLIC_DEFINED_ORGANIZATION_ID + “workspace not pinned” gate.
- Correct pattern (already working in jucampos): runtime myDefinedOrganizations → persist defined.activeOrganizationId → send X-Defined-Organization-Id on authenticated ops.

Implement:
1. Remove NEXT_PUBLIC_DEFINED_ORGANIZATION_ID / getSiteOrganizationId / getDefaultOrganizationId everywhere.
2. Rewrite organization.ts with resolveDefinedOrganization: stored id → slug "defined-lab" → single membership.
3. definedGraphQL: SKIP_ORG_OPS + skipOrgHeader option; header from localStorage only.
4. definedPublicGraphQL: NO org header; callers pass organizationSlug "defined-lab" (or NEXT_PUBLIC_PUBLIC_ORG_SLUG).
5. DefinedOrganizationProvider + layout gate like jucampos (no env pin screen).
6. Workspace switcher when user has 2+ orgs.
7. Update .env.example: only GRAPHQL_URL, API_URL, SITE_URL, optional PUBLIC_ORG_SLUG=defined-lab.

Constraints:
- Do not set NEXT_PUBLIC_DEFINED_ORG_SLUG on Defined Lab (Juliana-only).
- Do not break CRM/proposals/invoices/branding.
- Prefer defined-lab when user also belongs to jucampos.
- Additive/refactor scoped to org context + public branding slug wiring.
```

---

## Out of scope

- Changing Juliana / jucampos
- Backend schema changes
- Branding portfolio upload UX (separate doc)
- Instagram / blog
