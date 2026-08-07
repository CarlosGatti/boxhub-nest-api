# Cursor Agent Script — Defined Backoffice: Multi-Tenant Workspace (Phase 3)

Use this document in the **Defined frontend / backoffice repository** to implement **organization workspace switching** and wire **all Defined GraphQL calls** to the correct tenant.

Backend **already deployed** in `boxhub-nest-api` (Phases 1–2) — **do not create new API endpoints**.

---

## Read first

| Doc (in `boxhub-nest-api`) | Purpose |
|----------------------------|---------|
| [`DEFINED_MULTI_TENANT.md`](./DEFINED_MULTI_TENANT.md) | Backend tenant model + API contract |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT login/register |
| [`defined-backoffice-frontend-cursor-agent-full.md`](./defined-backoffice-frontend-cursor-agent-full.md) | CRM + intake screens (Phase 1A/1B) |
| This file | Workspace selector + org context wiring |

Backend code references:

| Path | Purpose |
|------|---------|
| `src/apps/defined-organization/` | Org queries/mutations |
| `src/apps/defined-organization/defined-org-context.ts` | Header + arg resolution |
| `src/apps/defined/` | CRM (org-scoped) |
| `src/apps/defined-proposals/` | Proposals (org-scoped) |
| `src/apps/defined-invoices/` | Invoices (org-scoped) |
| `src/apps/defined-branding/` | Branding admin (org-scoped) |

---

## Product summary

Defined backoffice is now **multi-tenant**:

- **Defined Lab** = default operator org (`slug: defined-lab`)
- Future client companies = separate orgs with isolated CRM data
- User can belong to **multiple orgs** and switch workspace in the UI

Without org context, authenticated Defined queries return:

```json
{
  "message": "organizationId is required (GraphQL argument or x-defined-organization-id header)",
  "extensions": { "code": "BAD_REQUEST" }
}
```

Without membership:

```json
{
  "message": "You do not have access to this organization workspace",
  "extensions": { "code": "FORBIDDEN" }
}
```

---

## Hard constraints (mandatory)

1. **Do not refactor unrelated modules** — scope changes to Defined backoffice + GraphQL client layer.
2. **Do not change global layout/design system** — add workspace switcher in existing header/sidebar slot only.
3. **Every authenticated Defined backoffice operation** must send org context (header preferred).
4. **Public respondent flows** (intake share link, proposal token, invoice token, public branding portfolio) — **no org header**.
5. **Academy module** (`definedAcademy*`) — **not org-scoped**; leave unchanged.
6. Reuse existing GraphQL client, auth store, routing, and error handling patterns.

---

## Architecture

```mermaid
flowchart TD
  Login[User logs in] --> FetchOrgs[myDefinedOrganizations]
  FetchOrgs --> Pick[Select workspace]
  Pick --> Persist[localStorage + React context]
  Persist --> Apollo[Apollo auth link adds X-Defined-Organization-Id]
  Apollo --> CRM[definedClients / projects / intake]
  Apollo --> Prop[definedProposals]
  Apollo --> Inv[definedInvoices]
  Apollo --> Brand[definedBrandingProjects]
```

**Recommended approach:** inject org id via **Apollo link header** (single place) rather than adding `$organizationId` to every GraphQL document manually.

---

## Step 0 — GraphQL operations (organizations)

Add to `src/features/defined/api/` (or equivalent):

```graphql
query MyDefinedOrganizations {
  myDefinedOrganizations {
    id
    name
    slug
    legalName
    myRole
  }
}

query DefinedOrganization($organizationId: Int!) {
  definedOrganization(organizationId: $organizationId) {
    id
    name
    slug
    myRole
  }
}

mutation CreateDefinedOrganization($input: CreateDefinedOrganizationInput!) {
  createDefinedOrganization(input: $input) {
    id
    name
    slug
    myRole
  }
}
```

Enum `DefinedOrganizationRole`: `OWNER` | `ADMIN` | `MEMBER`

---

## Step 1 — Organization context (React)

Create `DefinedOrganizationProvider` (adapt paths to repo conventions):

```typescript
// src/features/defined/context/defined-organization-context.tsx

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'defined.activeOrganizationId';

export type DefinedOrganization = {
  id: number;
  name: string;
  slug: string;
  legalName?: string | null;
  myRole: 'OWNER' | 'ADMIN' | 'MEMBER';
};

type ContextValue = {
  organizations: DefinedOrganization[];
  activeOrganization: DefinedOrganization | null;
  activeOrganizationId: number | null;
  isLoading: boolean;
  setActiveOrganizationId: (id: number) => void;
  refreshOrganizations: () => Promise<void>;
};

const DefinedOrganizationContext = createContext<ContextValue | null>(null);

export function DefinedOrganizationProvider({
  children,
  fetchOrganizations,
}: {
  children: ReactNode;
  fetchOrganizations: () => Promise<DefinedOrganization[]>;
}) {
  const [organizations, setOrganizations] = useState<DefinedOrganization[]>([]);
  const [activeOrganizationId, setActiveOrganizationIdState] = useState<number | null>(
    () => {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? Number(raw) : NaN;
      return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    },
  );
  const [isLoading, setIsLoading] = useState(true);

  const refreshOrganizations = useCallback(async () => {
    setIsLoading(true);
    try {
      const list = await fetchOrganizations();
      setOrganizations(list);

      const storedId = activeOrganizationId;
      const stillValid = storedId && list.some((o) => o.id === storedId);
      const nextId = stillValid ? storedId : list[0]?.id ?? null;

      if (nextId !== storedId) {
        setActiveOrganizationIdState(nextId);
        if (nextId) localStorage.setItem(STORAGE_KEY, String(nextId));
        else localStorage.removeItem(STORAGE_KEY);
      }
    } finally {
      setIsLoading(false);
    }
  }, [activeOrganizationId, fetchOrganizations]);

  useEffect(() => {
    void refreshOrganizations();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps — mount once after auth

  const setActiveOrganizationId = useCallback((id: number) => {
    setActiveOrganizationIdState(id);
    localStorage.setItem(STORAGE_KEY, String(id));
  }, []);

  const activeOrganization = useMemo(
    () => organizations.find((o) => o.id === activeOrganizationId) ?? null,
    [organizations, activeOrganizationId],
  );

  const value = useMemo(
    () => ({
      organizations,
      activeOrganization,
      activeOrganizationId,
      isLoading,
      setActiveOrganizationId,
      refreshOrganizations,
    }),
    [
      organizations,
      activeOrganization,
      activeOrganizationId,
      isLoading,
      setActiveOrganizationId,
      refreshOrganizations,
    ],
  );

  return (
    <DefinedOrganizationContext.Provider value={value}>
      {children}
    </DefinedOrganizationContext.Provider>
  );
}

export function useDefinedOrganization() {
  const ctx = useContext(DefinedOrganizationContext);
  if (!ctx) {
    throw new Error('useDefinedOrganization must be used within DefinedOrganizationProvider');
  }
  return ctx;
}
```

Mount provider **inside authenticated `/defined` layout**, after JWT is available.

---

## Step 2 — Apollo link (org header)

Extend existing auth link (do not duplicate Apollo clients):

```typescript
// apollo/defined-organization-link.ts

import { ApolloLink } from '@apollo/client';

const STORAGE_KEY = 'defined.activeOrganizationId';

/** Adds X-Defined-Organization-Id for Defined backoffice requests. */
export const definedOrganizationLink = new ApolloLink((operation, forward) => {
  const { operationName } = operation;

  // Skip org header for public + org-bootstrap operations
  const skip = new Set([
    'MyDefinedOrganizations',
    'DefinedOrganization',
    'CreateDefinedOrganization',
    'AddDefinedOrganizationMember',
    // Public respondent / portfolio (no auth org)
    'DefinedIntakeFormForRespondent',
    'SubmitDefinedIntakeFormByShareToken',
    'DefinedProposalForRecipient',
    'ApproveDefinedProposalByToken',
    'DeclineDefinedProposalByToken',
    'DefinedInvoiceForRecipient',
    'DefinedPublicBrandingProjects',
    'DefinedPublicBrandingProjectBySlug',
    // Auth
    'Login',
    'Register',
    'VerifyEmail',
    'RequestPasswordReset',
    'ResetPassword',
  ]);

  if (!skip.has(operationName ?? '')) {
    const raw = localStorage.getItem(STORAGE_KEY);
    const orgId = raw ? Number(raw) : NaN;
    if (Number.isFinite(orgId) && orgId > 0) {
      operation.setContext(({ headers = {} }) => ({
        headers: {
          ...headers,
          'X-Defined-Organization-Id': String(orgId),
        },
      }));
    }
  }

  return forward(operation);
});
```

Wire into Apollo chain **after** auth link:

```typescript
const link = ApolloLink.from([
  authLink,
  definedOrganizationLink,
  httpLink,
]);
```

> **Alternative:** pass `$organizationId: Int` on each operation. Header approach is preferred — less churn in `.gql` files.

---

## Step 3 — Workspace switcher UI

Add to Defined backoffice shell (header or sidebar — match existing nav):

**Component:** `DefinedOrganizationSwitcher`

Behavior:

1. Shows `activeOrganization.name` + role badge (`OWNER` / `ADMIN` / `MEMBER`)
2. Dropdown lists `organizations` from context
3. On select → `setActiveOrganizationId(id)` → **invalidate/refetch active Defined queries**
4. If `organizations.length === 0` after load → show empty state: *"No workspace access"*
5. If `organizations.length === 1` → still show name (no dropdown needed, optional)

```typescript
function DefinedOrganizationSwitcher() {
  const {
    organizations,
    activeOrganization,
    setActiveOrganizationId,
    isLoading,
  } = useDefinedOrganization();
  const client = useApolloClient();

  if (isLoading) return <Skeleton className="h-8 w-40" />;

  if (!activeOrganization) {
    return <span className="text-muted-foreground text-sm">No workspace</span>;
  }

  const onChange = (id: number) => {
    setActiveOrganizationId(id);
    client.refetchQueries({ include: 'active' }); // or tag-based refetch
  };

  // Render <Select> or existing dropdown component
}
```

**After org switch:** refetch list pages (clients, projects, proposals, etc.) so stale cross-org data never flashes.

---

## Step 4 — Guard: block Defined routes without org

In `/defined` layout:

```typescript
const { activeOrganizationId, isLoading, organizations } = useDefinedOrganization();

if (!isLoading && organizations.length === 0) {
  return <NoDefinedWorkspaceAccess />;
}

if (!isLoading && !activeOrganizationId) {
  return <SelectWorkspacePrompt />; // rare: list loaded but id unset
}
```

Children render only when `activeOrganizationId` is set.

---

## Step 5 — Update existing GraphQL documents

**No variable changes required** if using the Apollo header link.

If any operation already passes variables, you may optionally add `$organizationId` — backend accepts either.

### Operations that **require** org context (authenticated)

#### Organizations (bootstrap — no header needed for list)

| Operation | Notes |
|-----------|-------|
| `myDefinedOrganizations` | Load workspaces |
| `definedOrganization(organizationId)` | Detail |
| `createDefinedOrganization` | Creates + auto-OWNER |
| `addDefinedOrganizationMember` | ADMIN/OWNER only |

#### CRM (`defined` module)

| Query | Mutation |
|-------|----------|
| `definedClients` | `createDefinedClient` |
| `definedClient` | `updateDefinedClient` |
| `definedProjects` | `createDefinedProject` |
| `definedProject` | `updateDefinedProject` |
| `definedInternalNotesByClient` | `changeDefinedProjectStatus` |
| `definedInternalNotesByProject` | `createDefinedInternalNote` |
| `definedIntakeFormsByClient` | `createDefinedIntakeForm` |
| `definedIntakeFormsByProject` | `submitDefinedIntakeForm` |
| `definedIntakeForm` | `markDefinedIntakeFormReviewed` |
| | `generateDefinedIntakeShareLink` |

`definedIntakeTemplate(formType)` — **no org** (static template metadata).

#### Proposals

| Query | Mutation |
|-------|----------|
| `definedProposals` | `createDefinedProposal` |
| `definedProposal` | `updateDefinedProposal` |
| `definedClientProposals` | `deleteDefinedProposal` |
| `definedProjectProposals` | `validateDefinedProposal` |
| | `publishDefinedProposal` |
| | `regenerateDefinedProposalShareToken` |
| | `archiveDefinedProposal` |
| | `duplicateDefinedProposal` |

#### Invoices

| Query | Mutation |
|-------|----------|
| `definedInvoices` | `createDefinedInvoice` |
| `definedInvoice` | `updateDefinedInvoice` |
| `definedProjectInvoices` | `deleteDefinedInvoice` |
| | `sendDefinedInvoice` |
| | `markDefinedInvoicePaid` |
| | `cancelDefinedInvoice` |
| | `sendDefinedInvoiceEmail` |

#### Branding (admin)

| Query | Mutation |
|-------|----------|
| `definedBrandingProjects` | `createDefinedBrandingProject` |
| `definedBrandingProject` | `updateDefinedBrandingProject` |
| `definedBrandingProjectBySlug` | `archiveDefinedBrandingProject` |
| `definedBrandingProjectsByClient` | `updateDefinedBrandingProjectVisibility` |
| `definedBrandingProjectsByProject` | `deleteDefinedBrandingProject` |
| | `createDefinedBrandingSection` |
| | `updateDefinedBrandingSection` |
| | `reorderDefinedBrandingSections` |
| | `deleteDefinedBrandingSection` |
| | `createDefinedBrandingAsset` |
| | `updateDefinedBrandingAsset` |
| | `deleteDefinedBrandingAsset` |

### Operations that **must NOT** send org header

| Operation | Route / usage |
|-----------|---------------|
| `definedIntakeFormForRespondent` | Public intake form |
| `submitDefinedIntakeFormByShareToken` | Public intake submit |
| `definedProposalForRecipient` | Public proposal view |
| `approveDefinedProposalByToken` | Public approve |
| `declineDefinedProposalByToken` | Public decline |
| `definedInvoiceForRecipient` | Public invoice view |
| `definedPublicBrandingProjects` | Marketing portfolio |
| `definedPublicBrandingProjectBySlug` | Marketing portfolio detail |
| All `definedAcademy*` / learner queries | Separate product |

---

## Step 6 — Optional admin: create organization

For platform admins / onboarding new client operators:

**Route:** `/defined/settings/organizations/new` (or modal)

```graphql
mutation CreateDefinedOrganization($input: CreateDefinedOrganizationInput!) {
  createDefinedOrganization(input: {
    name: "Acme Agency"
    slug: "acme-agency"
    legalName: "Acme Agency LLC"
  }) {
    id
    name
    slug
    myRole
  }
}
```

After create → `setActiveOrganizationId(newOrg.id)` → navigate to empty clients list.

Slug rules (backend normalizes): lowercase, alphanumeric + hyphens.

---

## Step 7 — Error handling

| Error | UX |
|-------|-----|
| `400` organizationId required | Org context missing — check provider + Apollo link order |
| `403` no access to organization | Clear storage id, refetch orgs, prompt re-select |
| `404` on client/project/proposal | Wrong org or deleted — show not found, stay in workspace |
| After org switch | Refetch active queries; clear detail pages if id not in new org |

---

## Step 8 — Testing checklist

### Workspace

- [ ] After login, `myDefinedOrganizations` loads (seed: Defined Lab for dev user)
- [ ] Switcher shows current org name
- [ ] Switching org refetches clients/projects lists
- [ ] `localStorage` persists selection across refresh
- [ ] Invalid stored id falls back to first org

### CRM

- [ ] `definedClients` returns only current org clients
- [ ] Create client appears in current org only
- [ ] Cannot open client from another org by URL id (404)

### Proposals / Invoices / Branding

- [ ] List/create/update works with header
- [ ] Public proposal/invoice links work **without** org header

### Regression

- [ ] Academy routes unchanged
- [ ] Public marketing pages unchanged
- [ ] Auth flow unchanged

---

## Suggested file structure (adapt to repo)

```
src/features/defined/
  context/
    defined-organization-context.tsx
  components/
    DefinedOrganizationSwitcher.tsx
    NoDefinedWorkspaceAccess.tsx
  api/
    defined-organizations.gql.ts
  hooks/
    useDefinedOrganization.ts          # re-export from context if preferred
apollo/
  defined-organization-link.ts
```

---

## Environment variables

No new frontend env vars. Existing GraphQL URL + JWT auth unchanged.

Dev backend CORS already allows `X-Defined-Organization-Id`.

---

## Acceptance criteria (must pass)

1. User with DEFINED app access sees workspace switcher on `/defined/*`
2. All backoffice CRUD (clients → branding) works with org header
3. Org switch changes visible data without manual page reload
4. Public token flows work without org header
5. No regressions outside Defined backoffice scope
6. Lint / build / tests pass

---

## Copy-paste prompt for Cursor (frontend repo)

```md
Implement Defined backoffice multi-tenant workspace (Phase 3) using existing project architecture.

Read and follow (from boxhub-nest-api docs):
1) docs/DEFINED_MULTI_TENANT.md
2) docs/defined-backoffice-frontend-cursor-agent-multi-tenant.md
3) docs/defined-auth-contract-for-frontend.md

Deliver:
1. DefinedOrganizationProvider + localStorage persistence (key: defined.activeOrganizationId)
2. Apollo link that sets X-Defined-Organization-Id on all authenticated Defined backoffice operations (exclude public token flows listed in doc)
3. Workspace switcher in Defined shell header/sidebar
4. Guard blocking /defined routes when user has zero organizations
5. Refetch active queries on org switch

Do NOT:
- Add organizationId to every .gql file if header link is used
- Scope definedAcademy* or public respondent routes
- Refactor unrelated modules or global layout

Verify against backend boxhub-nest-api (myDefinedOrganizations, definedClients with header).
```

---

## Backend seed (local dev)

In `boxhub-nest-api`:

```bash
npm run seed:defined-organizations
```

Default org: **Defined Lab** (`id: 1`, `slug: defined-lab`). Dev user gets `OWNER` role.
