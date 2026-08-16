# Defined Organization — Marketing Blog

Org-scoped editorial blog for operator marketing sites (Defined Lab, Juliana Campos, future tenants).

Each organization has isolated posts. Public site reads by **`organizationSlug`** — no auth.

---

## Data model

```
DefinedOrganization
  └── DefinedOrganizationBlogPost[]
```

| Field | Notes |
|-------|--------|
| `slug` | Unique per org — URL segment |
| `title`, `excerpt`, `body` | `body` supports Markdown/HTML (render on frontend) |
| `coverImageUrl` | Hero / card image |
| `authorName` | Display byline |
| `status` | `DRAFT` \| `PUBLISHED` \| `ARCHIVED` |
| `publishedAt` | Set on first publish |
| `tags` | string[] (max 12, lowercase) |
| `seoTitle`, `seoDescription` | Optional overrides |
| `readingTimeMinutes` | Auto-calculated (~200 wpm) |

---

## Admin API (GraphQL + JWT + org context)

Requires `X-Defined-Organization-Id` or `organizationId` arg. App: `DEFINED`.

| Operation | Description |
|-----------|-------------|
| `definedOrganizationBlogPosts(filter?)` | List (staff) |
| `definedOrganizationBlogPost(id)` | Detail |
| `definedOrganizationBlogPostBySlug(slug)` | Detail by slug |
| `createDefinedOrganizationBlogPost(input)` | Create |
| `updateDefinedOrganizationBlogPost(input)` | Update |
| `publishDefinedOrganizationBlogPost(input)` | Publish / unpublish |
| `archiveDefinedOrganizationBlogPost(id)` | Archive |
| `deleteDefinedOrganizationBlogPost(id)` | Delete |

### Filter input

```graphql
input DefinedOrganizationBlogPostsFilterInput {
  status: DefinedOrganizationBlogPostStatus
  tag: String
  take: Int
  skip: Int
}
```

### Create example

```graphql
mutation {
  createDefinedOrganizationBlogPost(input: {
    title: "Como construir uma marca autêntica"
    slug: "marca-autentica"
    excerpt: "Estratégia antes de estética."
    body: "## Intro\n\nConteúdo em Markdown..."
    coverImageUrl: "https://..."
    authorName: "Juliana Campos"
    tags: ["branding", "estrategia"]
    status: DRAFT
  }) {
    id slug status
  }
}
```

---

## Public API (REST — no auth)

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/public/organizations/:slug/blog` | Published list |
| `GET` | `/public/organizations/:slug/blog/:postSlug` | Single post |

Query params (list): `tag`, `take` (max 50), `skip`

### List response

```json
{
  "enabled": true,
  "organizationName": "Juliana Campos",
  "total": 3,
  "items": [
    {
      "slug": "marca-autentica",
      "title": "Como construir uma marca autêntica",
      "excerpt": "Estratégia antes de estética.",
      "coverImageUrl": "https://...",
      "authorName": "Juliana Campos",
      "publishedAt": "2026-08-01T12:00:00.000Z",
      "tags": ["branding", "estrategia"],
      "readingTimeMinutes": 5
    }
  ]
}
```

### Detail response

Same fields + `body`, `seoTitle`, `seoDescription`

If not found: `{ "enabled": false }`

---

## Module layout

```
src/apps/defined-org-blog/
  defined-org-blog.service.ts          # Admin CRUD
  defined-org-blog.resolver.ts         # GraphQL admin
  defined-org-blog-public.service.ts
  defined-org-blog-public.controller.ts
  dto/
  types/
  utils/blog-post.util.ts
```

Migration: `20260807200000_add_defined_organization_blog`

---

## Frontend script

See [`defined-jucampos-blog-frontend-cursor-agent.md`](./defined-jucampos-blog-frontend-cursor-agent.md).

---

## Nginx (production)

Public blog uses REST under `/public/organizations/...`. Ensure CORS allows frontend origin on `location /public/` if fetched from browser (same as Instagram feed).

---

## Tenants

| Org | Slug | Public base |
|-----|------|-------------|
| Defined Lab | `defined-lab` | `/public/organizations/defined-lab/blog` |
| Juliana Campos | `jucampos` | `/public/organizations/jucampos/blog` |
