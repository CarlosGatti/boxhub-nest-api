# Defined Multi-Tenant — Backend Reference

Defined backoffice supports **multiple operator organizations** (tenants). Each tenant has its own clients, projects, proposals, invoices, and branding — isolated by `DefinedOrganization`.

---

## Data model

| Entity | Role |
|--------|------|
| `DefinedOrganization` | Company running the backoffice (Defined Lab or a client operator) |
| `DefinedOrganizationMember` | User membership + role (`OWNER`, `ADMIN`, `MEMBER`) |
| `DefinedClient.organizationId` | End-customer belongs to one operator org |

Tenant isolation flows through **`DefinedClient.organizationId`**. Proposals, invoices, and branding projects inherit org scope via `clientId → organizationId`.

---

## GraphQL — Organizations

```graphql
query MyDefinedOrganizations {
  myDefinedOrganizations {
    id
    name
    slug
    legalName
    website
    active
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

mutation AddDefinedOrganizationMember($input: AddDefinedOrganizationMemberInput!) {
  addDefinedOrganizationMember(input: $input)
}
```

### Roles

| Role | Capabilities |
|------|--------------|
| `OWNER` | Full access + create org + manage members |
| `ADMIN` | Full data access + add members |
| `MEMBER` | Read/write org data (no member management) |

---

## Organization context (required)

Every **authenticated** Defined backoffice operation (CRM, proposals, invoices, branding) requires tenant context:

1. GraphQL argument `organizationId: Int` (nullable in schema, required at runtime), **or**
2. HTTP header `X-Defined-Organization-Id: <id>`

Resolution order: GraphQL arg → header → `400 Bad Request`.

Membership is validated: non-members get `403 Forbidden`.

### CORS (development)

Backend allows header `X-Defined-Organization-Id` in dev CORS preflight.

### CORS (production / Nginx)

Nginx must allow the same header on `/graphql` (and any REST admin routes). In `nginx-template.conf`:

```nginx
add_header Access-Control-Allow-Headers "...,X-Defined-Organization-Id" always;
```

Also whitelist each frontend origin (e.g. `https://jucampos.vercel.app`) in the `$http_origin` regex.

---

## Scoped modules

| Module | Scoped | Public (no org) |
|--------|--------|-----------------|
| CRM (`defined`) | All auth ops | Intake by share token |
| Proposals | All auth ops | Recipient view / approve / decline by token |
| Invoices | All auth ops | Recipient view by public token |
| Branding | All auth ops | Public portfolio list/slug |
| Organizations | Own queries (no parent org) | — |

### Invoice numbering

`INV-YYYY-NNNN` is generated **per organization** (not global).

---

## Default tenant (migration)

Existing data was backfilled to:

- **Name:** Defined Lab  
- **Slug:** `defined-lab`

Seed: `npm run seed:defined-organizations`

---

## Frontend integration

See [`defined-backoffice-frontend-cursor-agent-multi-tenant.md`](./defined-backoffice-frontend-cursor-agent-multi-tenant.md) for the full Phase 3 implementation script.

---

## Env vars

No new env vars required for multi-tenant. Existing Defined auth and GraphQL setup unchanged.
