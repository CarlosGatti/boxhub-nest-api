# Defined Organization — Instagram Homepage (Manual Feed)

Organization-scoped, **manually curated** Instagram tiles for **public homepages only**. No Meta OAuth, no business account requirement.

Independent from Portfolio / Projects / Branding modules.

---

## Architecture

```
DefinedOrganization (Int id, slug)
  └── DefinedOrganizationInstagramFeed (1:1)
        └── DefinedOrganizationInstagramItem[] (sortOrder, mediaUrl, …)
```

- Admin curates 1–20 tiles in the backoffice (homepage shows 6 or 9).
- Public homepage reads PostgreSQL only — no external API on page view.
- Media URLs must be **HTTPS** and publicly reachable (CDN, S3, or direct Instagram CDN links pasted by admin).

---

## Environment variables

**None required** for this feature. Remove legacy OAuth vars if still present:

- `INSTAGRAM_APP_ID`
- `INSTAGRAM_APP_SECRET`
- `INSTAGRAM_OAUTH_REDIRECT_URI`
- `INSTAGRAM_GRAPH_API_VERSION`
- `INTEGRATION_ENCRYPTION_KEY`

---

## REST endpoints

### Admin (JWT + DEFINED app + org OWNER/ADMIN)

Base path: `/organizations/:organizationId/integrations/instagram`

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/` | Feed settings + all curated items |
| `PATCH` | `/` | Update settings |
| `POST` | `/items` | Add tile |
| `PATCH` | `/items/:itemId` | Update tile |
| `DELETE` | `/items/:itemId` | Remove tile |
| `PUT` | `/items/reorder` | Reorder tiles |

#### `GET /` response

```json
{
  "configured": true,
  "homepageEnabled": true,
  "homepageLimit": 6,
  "username": "definedlab",
  "profileUrl": "https://www.instagram.com/definedlab/",
  "items": [
    {
      "id": "uuid",
      "sortOrder": 0,
      "mediaType": "IMAGE",
      "mediaUrl": "https://…",
      "thumbnailUrl": "https://…",
      "permalink": "https://www.instagram.com/p/…",
      "caption": "Optional caption",
      "publishedAt": "2026-01-15T12:00:00.000Z"
    }
  ]
}
```

When no feed exists yet: `configured: false`, empty `items`, defaults `homepageEnabled: false`, `homepageLimit: 6`.

#### `PATCH /` body (all optional)

```json
{
  "homepageEnabled": true,
  "homepageLimit": 6,
  "username": "definedlab",
  "profileUrl": "https://www.instagram.com/definedlab/"
}
```

`homepageLimit` must be `6` or `9`. If `username` is sent without `profileUrl`, backend auto-builds `https://www.instagram.com/{username}/`.

#### `POST /items` body

```json
{
  "mediaType": "IMAGE",
  "mediaUrl": "https://…",
  "thumbnailUrl": "https://…",
  "permalink": "https://www.instagram.com/p/…",
  "caption": "Optional",
  "publishedAt": "2026-01-15T12:00:00.000Z"
}
```

`mediaType`: `IMAGE` | `VIDEO` | `CAROUSEL`. Max **20** items per org.

#### `PUT /items/reorder` body

```json
{
  "itemIds": ["uuid-1", "uuid-2", "uuid-3"]
}
```

Must include every item id exactly once, in display order.

### Public homepage feed

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/public/organizations/:slug/instagram` | Published feed (no auth) |

Returns `enabled: false` when:

- Org inactive or missing
- Feed not configured / `homepageEnabled` is false
- No `username`
- No renderable items after applying `homepageLimit`

Example when enabled:

```json
{
  "enabled": true,
  "account": {
    "username": "definedlab",
    "permalink": "https://www.instagram.com/definedlab/"
  },
  "items": [
    {
      "id": "uuid",
      "type": "IMAGE",
      "mediaUrl": "https://…",
      "thumbnailUrl": "https://…",
      "permalink": "https://www.instagram.com/p/…",
      "caption": null,
      "publishedAt": "2026-01-15T12:00:00.000Z"
    }
  ]
}
```

Note: public items use `type` (not `mediaType`) for historical compatibility.

---

## Module layout

```
src/apps/defined-instagram/
  controllers/
    instagram-integration.controller.ts   # Admin REST
    instagram-public.controller.ts        # Public feed
  services/
    instagram-feed.service.ts
    instagram-manual-items.service.ts
    instagram-public.service.ts
  dto/
    instagram-settings.dto.ts
    instagram-feed-item.dto.ts
    instagram-public-response.dto.ts
```

Migration: `20260807160000_instagram_manual_feed`

---

## Frontend agent script

See `docs/defined-backoffice-frontend-cursor-agent-instagram-integration.md`.
