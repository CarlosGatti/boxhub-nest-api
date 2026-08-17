# Audio Spectrum — Defined API

Organization slug: **`audiospectrum`**

No proposals / marketing pipeline. Site products:

1. Public gallery (Instagram-style posts + carousels)
2. Contact form (`contact`)
3. Production event brief form (`production_event`)
4. Admin rental catalog (Sanity proxy, Audio Spectrum only)

## Setup

```bash
npm run prisma:migrate
npm run seed:audiospectrum:setup
# or separately:
# AUDIOSPECTRUM_OWNER_EMAIL=eduardo.gf@hotmail.com npm run seed:defined-organizations
# AUDIOSPECTRUM_ADMIN_PASSWORD='...' npm run seed:audiospectrum
```

**Team (seed):** OWNER via `AUDIOSPECTRUM_OWNER_EMAIL` (default `eduardo.gf@hotmail.com`); ADMIN Maite via `seed:audiospectrum` (default `maitesvj1@gmail.com`). Set `AUDIOSPECTRUM_ADMIN_PASSWORD` to set her password on seed.

## Auth

| Surface | Auth |
|--------|------|
| Public REST `/v1/organizations/audiospectrum/...` | None |
| Admin REST `/v1/admin/organizations/audiospectrum/...` | JWT + Defined app access + org OWNER/ADMIN |

Admin requests use the same Bearer token as the Defined backoffice GraphQL API.

## Geo

```http
GET /v1/geo/us-states?q=ma
```

Returns `{ "data": [{ "code": "MA", "name": "Massachusetts" }, ...] }`.

## Gallery (public)

```http
GET /v1/organizations/audiospectrum/gallery/posts?tag=audio&state=MA&q=garden&page=1&per_page=24
GET /v1/organizations/audiospectrum/gallery/posts/:id
GET /v1/organizations/audiospectrum/gallery/tags
```

Pagination: `{ data: [...], meta: { page, per_page, total } }`.

Published posts only (status `published` + ≥1 media). Drafts → 404 on detail.

## Gallery (admin)

```http
GET    /v1/admin/organizations/audiospectrum/gallery/posts
POST   /v1/admin/organizations/audiospectrum/gallery/posts
GET    /v1/admin/organizations/audiospectrum/gallery/posts/:id
PATCH  /v1/admin/organizations/audiospectrum/gallery/posts/:id
DELETE /v1/admin/organizations/audiospectrum/gallery/posts/:id
POST   /v1/admin/organizations/audiospectrum/gallery/posts/:id/media   # multipart files[]
PATCH  /v1/admin/organizations/audiospectrum/gallery/posts/:id/media/reorder
DELETE /v1/admin/organizations/audiospectrum/gallery/media/:id
GET    /v1/admin/organizations/audiospectrum/gallery/tags
POST   /v1/admin/organizations/audiospectrum/gallery/tags
```

Publish requires at least one uploaded image. Cover = media at `position: 0`.

## Forms (public)

```http
POST /v1/organizations/audiospectrum/forms/contact/submissions
POST /v1/organizations/audiospectrum/forms/production_event/submissions
GET  /v1/organizations/audiospectrum/forms/production_event   # schema + field options
```

Contact body:

```json
{
  "name": "Jane Doe",
  "email": "jane@venue.com",
  "phone": "+1 (781) 000-0000",
  "subject": "Rental for June",
  "message": "Need PA and lighting for 800 guests."
}
```

Response: `{ "ok": true, "id": "uuid" }`. Rate-limited (8/min/IP).

Notifications → `info@audiospectrum.com`.

## Forms (admin inbox)

```http
GET   /v1/admin/organizations/audiospectrum/forms/contact/submissions
GET   /v1/admin/organizations/audiospectrum/forms/contact/submissions/:id
PATCH /v1/admin/organizations/audiospectrum/forms/contact/submissions/:id   # { "status": "read" }

GET   /v1/admin/organizations/audiospectrum/forms/production_event/submissions
GET   /v1/admin/organizations/audiospectrum/forms/production_event/submissions/:id
PATCH /v1/admin/organizations/audiospectrum/forms/production_event/submissions/:id
```

Status values: `new`, `read`, `archived`.

## Catalog (admin, Sanity)

Enabled only for slug `audiospectrum`. Writes go to the existing Sanity product schema (`name`, `description`, `image`, `category[]`, `manufacturer`). Draft vs published uses Sanity `drafts.{id}`. Product ids are Sanity document ids, not UUIDs — do not use `ParseUUIDPipe`.

Env (server only):

```bash
AUDIOSPECTRUM_SANITY_PROJECT_ID=
AUDIOSPECTRUM_SANITY_DATASET=production
AUDIOSPECTRUM_SANITY_TOKEN=   # write token
```

```http
GET    /v1/admin/organizations/audiospectrum/catalog/meta
GET    /v1/admin/organizations/audiospectrum/catalog/stats
GET    /v1/admin/organizations/audiospectrum/catalog/products
POST   /v1/admin/organizations/audiospectrum/catalog/products
GET    /v1/admin/organizations/audiospectrum/catalog/products/:id
PATCH  /v1/admin/organizations/audiospectrum/catalog/products/:id
POST   /v1/admin/organizations/audiospectrum/catalog/products/:id/image   # multipart file

GET    /v1/admin/organizations/audiospectrum/catalog/collections
POST   /v1/admin/organizations/audiospectrum/catalog/collections
GET    /v1/admin/organizations/audiospectrum/catalog/collections/:id
PATCH  /v1/admin/organizations/audiospectrum/catalog/collections/:id
DELETE /v1/admin/organizations/audiospectrum/catalog/collections/:id
POST   /v1/admin/organizations/audiospectrum/catalog/collections/:id/image

GET    /v1/admin/organizations/audiospectrum/catalog/categories
POST   /v1/admin/organizations/audiospectrum/catalog/categories
GET    /v1/admin/organizations/audiospectrum/catalog/categories/:id
PATCH  /v1/admin/organizations/audiospectrum/catalog/categories/:id
DELETE /v1/admin/organizations/audiospectrum/catalog/categories/:id
POST   /v1/admin/organizations/audiospectrum/catalog/categories/:id/image

GET    /v1/admin/organizations/audiospectrum/catalog/manufacturers
POST   /v1/admin/organizations/audiospectrum/catalog/manufacturers
GET    /v1/admin/organizations/audiospectrum/catalog/manufacturers/:id
PATCH  /v1/admin/organizations/audiospectrum/catalog/manufacturers/:id
DELETE /v1/admin/organizations/audiospectrum/catalog/manufacturers/:id
POST   /v1/admin/organizations/audiospectrum/catalog/manufacturers/:id/image
```

Taxonomy writes go to published Sanity documents (no drafts). Schema:

- collection: `name`, `slug`, `image`, `categories[]` (category refs)
- category: `name`, `slug`, `image`
- manufacturer: `name`, `logo`

A product only appears on `/rentals` if its category is attached to a collection. Delete is blocked when products still reference a category or manufacturer.

List response: `{ products, categories, brands }`.

Create/get/patch response: `{ product }`.

PATCH body may include product fields (`name`, `description`, `categoryId`, `brandId`, `status`) or `{ "action": "duplicate" | "archive" }`. `status: "published"` publishes the draft. `archive` unpublishes (keeps the draft).

Image upload: multipart field `file` (processed image from the admin UI, typically WebP/JPEG). Other orgs receive 404.

Public `/rentals` still reads Sanity from the Next.js site. Freshness is ISR + the existing Sanity webhook (`/api/sanity/revalidate`).

## CORS (production)

Add `audiospectrum.com`, `www.audiospectrum.com`, and Vercel preview hosts to Nginx (see `nginx-template.conf`). PM2 restart not required for CORS-only changes.

## Frontend

| Doc | Purpose |
|-----|---------|
| [`defined-audiospectrum-frontend-cursor-agent-tenant.md`](./defined-audiospectrum-frontend-cursor-agent-tenant.md) | Auth, tenant lock, standardized requests (like jucampos) |
| [`audiospectrum-frontend-cursor-agent.md`](./audiospectrum-frontend-cursor-agent.md) | Full UX (gallery CMS, public viewer, inboxes) |

## Module

Implementation: `src/apps/defined-org-site/` (reusable for other org-scoped site features).

