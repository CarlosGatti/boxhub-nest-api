# Cursor Agent Script — Defined Frontend: Fix Organization Context (CORRECT PATTERN)

Use this in the **Defined frontend** (`defined-website` / `defined-lab.com` / `defined.one`).

**Goal:** restore working multi-tenant org context **without breaking Defined Lab**, and **without copying Juliana’s white-label lock** into Defined.

**Do not modify** the `jucampos` repo from this task.

Backend already enforces org context — **do not create new API endpoints**.

---

## Read first

| Doc | Purpose |
|-----|---------|
| [`DEFINED_MULTI_TENANT.md`](./DEFINED_MULTI_TENANT.md) | Backend tenant model |
| [`defined-backoffice-frontend-cursor-agent-multi-tenant.md`](./defined-backoffice-frontend-cursor-agent-multi-tenant.md) | Workspace switcher + header |
| [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md) | Juliana-only slug lock (reference — **do not apply to Defined**) |
| This file | **Correction** for wrong env var / wrong discovery pattern |

---

## What is wrong today (must fix)

The Defined frontend introduced:

```env
NEXT_PUBLIC_DEFINED_ORGANIZATION_ID=1   # ❌ WRONG — remove this
```

That pattern is **incorrect** and fragile:

1. **Org id is numeric and environment-specific** (local DB ≠ production DB). Baking it into `NEXT_PUBLIC_*` breaks across envs and deploys.
2. Defined Lab is **multi-tenant** — users can belong to multiple orgs and must be able to switch. A hardcoded id fights that.
3. Juliana Campos (`jucampos`) is a **white-label prototype** locked by **slug**, not by id. Defined Lab must **not** copy that lock.

Also wrong / confusing storage keys:

| Key | Purpose |
|-----|---------|
| `defined.activeOrganizationId` | ✅ The id sent as `X-Defined-Organization-Id` |
| `defined.activeOrganization` | Optional JSON meta for UI only — **not** the header source |

If console shows:

```js
localStorage.getItem("defined.activeOrganization") // null
```

That only means **meta** is missing. Always check:

```js
localStorage.getItem("defined.activeOrganizationId")
```

---

## Correct product rules (two frontends, two behaviors)

| Deploy | Env lock | How org id is chosen | Workspace switcher |
|--------|----------|----------------------|--------------------|
| **Defined Lab** (`defined-lab.com`) | **None** — do not set org slug/id env | After login → `myDefinedOrganizations` → stored id if still valid, else prefer slug `defined-lab`, else `list[0]` → save id to localStorage | Show when `organizations.length > 1` |
| **Juliana** (`jucampos.vercel.app`) | `NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos` | After login → find org where `slug === "jucampos"` only; deny if missing | **Hidden** |

**Never** put `organizationId` in env for Defined Lab.

**Never** set `NEXT_PUBLIC_DEFINED_ORG_SLUG` on Defined Lab (that would lock Defined to one tenant).

---

## Env vars — Defined Lab (correct)

```env
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_SITE_URL=https://defined-lab.com
# optional
# NEXT_PUBLIC_PUBLIC_API_URL=https://www.discart.me
```

### Remove from Defined Lab `.env` / Vercel

```env
# DELETE THESE IF PRESENT
NEXT_PUBLIC_DEFINED_ORGANIZATION_ID=...
NEXT_PUBLIC_DEFINED_ORG_SLUG=...
NEXT_PUBLIC_PUBLIC_ORG_SLUG=jucampos
NEXT_PUBLIC_ORGANIZATION_SLUG=...
```

Update `.env.example` accordingly: **do not document** `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID`.

---

## Runtime contract (backend — already live)

Authenticated Defined ops (clients, projects, proposals, invoices, branding, …) require:

```http
X-Defined-Organization-Id: <numeric id>
```

or GraphQL arg `organizationId`.

Without it:

```json
{ "message": "organizationId is required (GraphQL argument or x-defined-organization-id header)" }
```

**Exception — must skip org header:**

- `myDefinedOrganizations` (and org create/member ops)
- Auth: login / register / verify / password reset / `me`
- Public portfolio: `definedPublicBranding*`
- Intake template public ops if any

`myDefinedOrganizations` is how the client **discovers** the id. It must run **without** the org header.

---

## Correct implementation (Defined Lab)

### 1) Delete build-time org id helpers

In `src/lib/defined-backoffice/organization.ts` (or equivalent):

- **Remove** `getDefaultOrganizationId()`
- **Remove** any read of `process.env.NEXT_PUBLIC_DEFINED_ORGANIZATION_ID`
- Keep only:
  - `getStoredOrganizationId()` / `setStoredOrganizationId()`
  - `getActiveOrganizationId()` = **stored id only** (no env fallback)
  - Optional meta helpers for display

### 2) Resolve org after login (before child CRM pages)

Mirror the jucampos provider logic, but **without** tenant lock:

```typescript
async function resolveWorkspace() {
  // 1) Discover memberships — MUST skip org header
  const data = await definedGraphQL<{
    myDefinedOrganizations: Array<{ id: string | number; name?: string; slug?: string; myRole?: string }>
  }>(MY_DEFINED_ORGANIZATIONS_QUERY, undefined, { skipOrgHeader: true })
  // If your client has no skipOrgHeader option, ensure this operation name is in SKIP_ORG_OPS.

  const list = data.myDefinedOrganizations ?? []
  if (list.length === 0) {
    // Show: "Your account is not a member of any Defined organization."
    return
  }

  const stored = getStoredOrganizationId()
  const storedValid = stored && list.some((o) => String(o.id) === String(stored))

  const preferred =
    (storedValid ? list.find((o) => String(o.id) === String(stored)) : null) ||
    list.find((o) => o.slug === "defined-lab") ||
    list[0]

  setStoredOrganizationId(preferred!.id)
  // optional: setActiveOrganization(preferred) for UI meta
}
```

**Important:** prefer slug `defined-lab` over blind `list[0]` when no valid stored id — so Defined Lab stays the company default even if the user also belongs to `jucampos`.

### 3) Inject header on all other authenticated calls

```typescript
const organizationId = getStoredOrganizationId()
if (organizationId) {
  headers["X-Defined-Organization-Id"] = String(organizationId)
}
```

Do **not** fall back to env.

### 4) Layout must wait until org is resolved

Current bug pattern:

```typescript
if (getActiveOrganizationId()) { setOrgReady(true); return } // skips discovery if env/id missing
// discovery runs but if it fails silently → children call GraphQL without header
```

Correct pattern:

1. Auth OK
2. Always run discovery if no **valid** stored id (or always refresh memberships once per session)
3. Persist id
4. Only then render children / set `orgReady`

Do **not** treat missing env as “already ready”.

### 5) Workspace switcher (Defined only)

When `organizations.length > 1`, allow switching:

```typescript
setStoredOrganizationId(nextId)
// then refetch lists / navigate to /defined
```

Never hide switcher on Defined Lab just because Juliana hides it.

### 6) Public branding (optional later)

Public queries use **slug**, not id:

```graphql
definedPublicBrandingProjects(organizationSlug: "defined-lab")
```

No auth header. Do **not** invent `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID` for public pages.

---

## Diagnosing production (defined-lab.com)

### A) Storage

```js
localStorage.getItem("defined.activeOrganizationId")  // must be a number string after login
localStorage.getItem("defined.activeOrganization")    // optional meta JSON — can be null
```

### B) Discovery query (no org header)

```js
fetch("https://www.discart.me/graphql", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer " + (localStorage.getItem("token") || localStorage.getItem("accessToken")),
  },
  body: JSON.stringify({
    query: `{ myDefinedOrganizations { id name slug myRole } }`,
  }),
})
  .then((r) => r.json())
  .then(console.log)
```

Expected success:

```json
{
  "data": {
    "myDefinedOrganizations": [
      { "id": 1, "name": "Defined Lab", "slug": "defined-lab", "myRole": "OWNER" }
    ]
  }
}
```

Then set (temporary smoke test only — code should do this):

```js
localStorage.setItem("defined.activeOrganizationId", "1") // use the real id from the response
location.reload()
```

If CRM then works, the only bug was **discovery/persist**, not CORS and not a missing env id.

### C) GraphQL Network tab

Request must include:

```http
Authorization: Bearer …
X-Defined-Organization-Id: <id>
```

HTTP 200 with GraphQL `errors[].message` containing `organizationId is required` = header still missing.

---

## About the previous analysis (what was right / wrong)

| Claim | Verdict |
|-------|---------|
| CORS / 200 OK means origin is allowed | ✅ Correct |
| Need to verify `x-defined-organization-id` in Request Headers | ✅ Correct |
| `localStorage` null ⇒ header not sent | ✅ Correct (check **`defined.activeOrganizationId`**, not only `defined.activeOrganization`) |
| Fix by setting `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID` | ❌ **Wrong** — fragile, breaks multi-tenant, wrong pattern |
| Auto-discover via `myDefinedOrganizations` then persist id | ✅ Correct approach |
| Juliana needs the same hardcoded id | ❌ Wrong — Juliana uses **`NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos`** only |

---

## Acceptance checklist

### Defined Lab

- [ ] No `NEXT_PUBLIC_DEFINED_ORGANIZATION_ID` in env / Vercel / `.env.example`
- [ ] No `NEXT_PUBLIC_DEFINED_ORG_SLUG` on Defined deploy
- [ ] After login, `myDefinedOrganizations` runs **without** org header
- [ ] `defined.activeOrganizationId` is set before CRM queries
- [ ] Authenticated GraphQL sends `X-Defined-Organization-Id`
- [ ] Prefer `slug === "defined-lab"` when choosing default among multiple memberships
- [ ] Workspace switcher works when user has 2+ orgs
- [ ] Existing Defined Lab CRM/proposals/invoices/branding still work

### Isolation (Juliana unchanged)

- [ ] Juliana still uses slug lock `jucampos` only
- [ ] Defined Lab users who also belong to `jucampos` do **not** accidentally default to Juliana on `defined-lab.com`

### Safety

- [ ] No changes to `jucampos` repo required for this fix
- [ ] No backend changes required

---

## Copy-paste prompt for Cursor (defined-website)

```md
Fix Defined Lab organization context. Do NOT modify the jucampos repo.

Read:
- boxhub-nest-api/docs/defined-backoffice-frontend-cursor-agent-fix-org-context.md
- boxhub-nest-api/docs/defined-backoffice-frontend-cursor-agent-multi-tenant.md
- boxhub-nest-api/docs/DEFINED_MULTI_TENANT.md

WRONG (remove):
- NEXT_PUBLIC_DEFINED_ORGANIZATION_ID and getDefaultOrganizationId()
- Any build-time hardcoded organization id
- Documenting that env var in .env.example

CORRECT:
1. After login, call myDefinedOrganizations with skipOrgHeader / SKIP_ORG_OPS
2. Resolve active org: valid stored id → else prefer slug "defined-lab" → else list[0]
3. Persist to localStorage key `defined.activeOrganizationId`
4. Send header `X-Defined-Organization-Id` on all other authenticated Defined GraphQL calls
5. Wait for org resolution before rendering /defined child pages
6. Keep workspace switcher for multi-org users
7. Do NOT set NEXT_PUBLIC_DEFINED_ORG_SLUG on Defined Lab (that is Juliana-only)

Env for Defined Lab only:
NEXT_PUBLIC_GRAPHQL_URL, NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SITE_URL

Preserve existing Defined Lab features (CRM, proposals, invoices, branding). Do not break multi-tenant switching.
```
