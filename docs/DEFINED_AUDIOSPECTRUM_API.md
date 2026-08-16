# Audio Spectrum — Defined API

Organization slug: **`audiospectrum`**

No proposals / marketing pipeline. Three products only:

1. Public gallery (Instagram-style posts + carousels)
2. Contact form (`contact`)
3. Production event brief form (`production_event`)

## Setup

```bash
npm run prisma:migrate
npm run seed:defined-organizations   # AUDIOSPECTRUM_OWNER_EMAIL=...
npm run seed:audiospectrum
```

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

## CORS (production)

Add `audiospectrum.com`, `www.audiospectrum.com`, and Vercel preview hosts to Nginx (see `nginx-template.conf`). PM2 restart not required for CORS-only changes.

## Frontend

| Doc | Purpose |
|-----|---------|
| [`defined-audiospectrum-frontend-cursor-agent-tenant.md`](./defined-audiospectrum-frontend-cursor-agent-tenant.md) | Auth, tenant lock, standardized requests (like jucampos) |
| [`audiospectrum-frontend-cursor-agent.md`](./audiospectrum-frontend-cursor-agent.md) | Full UX (gallery CMS, public viewer, inboxes) |

## Module

Implementation: `src/apps/defined-org-site/` (reusable for other org-scoped site features).

