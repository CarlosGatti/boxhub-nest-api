# Cursor Agent Script — Org Blog (Juliana Campos + Multi-Tenant)

Implement the **marketing blog** for `jucampos.vercel.app` (and reusable for any org) with **senior agency UX** — editorial, calm, image-forward, like top design studios (Pentagram, Collins, Sagmeister-adjacent tone: refined, not corporate SaaS).

Backend is ready in `boxhub-nest-api` — **do not invent new endpoints**.

---

## Read first

| Doc | Purpose |
|-----|---------|
| [`DEFINED_ORG_BLOG.md`](./DEFINED_ORG_BLOG.md) | Backend REST + GraphQL |
| [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md) | Org lock `jucampos` |
| This file | Public blog + backoffice CMS UX |

---

## Product vision

| Surface | Feeling |
|---------|---------|
| **Public `/blog`** | Editorial magazine — whitespace, typography, slow scroll |
| **Public `/blog/[slug]`** | Long-form reading — distraction-free, cinematic hero |
| **Backoffice `/defined/blog`** | Quiet CMS — write, preview, publish without friction |

Juliana publishes thought leadership on branding. Defined Lab uses the same engine with `defined-lab` slug.

---

## Environment

```env
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_SITE_URL=https://jucampos.vercel.app
NEXT_PUBLIC_DEFINED_ORG_SLUG=jucampos
NEXT_PUBLIC_PUBLIC_ORG_SLUG=jucampos
```

---

# Part A — Public marketing site

## A.1 Routes

| Route | Purpose |
|-------|---------|
| `/blog` | Index — grid of published posts |
| `/blog/[slug]` | Article detail |
| `/blog/tag/[tag]` | Filtered index (optional) |

Use **ISR/revalidate** `300` seconds — content changes infrequently.

## A.2 Data fetching (REST)

```typescript
const publicBase =
  process.env.NEXT_PUBLIC_API_URL!.replace(/\/$/, '');
const orgSlug =
  process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG ?? 'jucampos';

export async function fetchBlogFeed(params?: {
  tag?: string;
  take?: number;
  skip?: number;
}) {
  const qs = new URLSearchParams();
  if (params?.tag) qs.set('tag', params.tag);
  if (params?.take) qs.set('take', String(params.take));
  if (params?.skip) qs.set('skip', String(params.skip));

  const res = await fetch(
    `${publicBase}/public/organizations/${orgSlug}/blog?${qs}`,
    { next: { revalidate: 300 } },
  );
  if (!res.ok) throw new Error('Blog feed unavailable');
  return res.json() as Promise<{
    enabled: boolean;
    organizationName?: string;
    total: number;
    items: BlogListItem[];
  }>;
}

export async function fetchBlogPost(slug: string) {
  const res = await fetch(
    `${publicBase}/public/organizations/${orgSlug}/blog/${slug}`,
    { next: { revalidate: 300 } },
  );
  if (!res.ok) throw new Error('Post unavailable');
  const data = await res.json();
  if (data.enabled === false) return null;
  return data as BlogPost;
}
```

**Nginx:** ensure `/public/` allows CORS from `jucampos.vercel.app` if fetching client-side. Prefer **Server Components** fetch (no CORS issue).

---

## A.3 UX — Blog index (`/blog`)

### Layout philosophy

- **Hero band:** single line — *"Insights"* or *"Journal"* — not "Blog" in generic sans-serif caps
- **No sidebar clutter** — one column grid, generous vertical rhythm
- **Card = image + title + excerpt + meta** — meta = date · reading time · optional tag

### Grid

```
Desktop: 2 columns, gap 48px
Tablet:  2 columns
Mobile:  1 column, full-bleed images
```

### Card interaction

- Entire card clickable
- Hover: image scale 1.02 (300ms ease), title underline subtle
- Focus ring for keyboard

### Empty state

If `enabled: false` or `items.length === 0`:

> Em breve — artigos sobre marca, estratégia e identidade visual.

Do not show broken empty grid.

### Tag filter (optional)

Horizontal scroll chips under hero — tapping `/blog/tag/branding` filters feed.

---

## A.4 UX — Article page (`/blog/[slug]`)

### Above the fold

```
[Cover image — 16:9 or 3:2, full width max 1200px]

Title — large serif, 40–56px desktop
Meta line: Author · 5 min read · 7 Aug 2026
Tags as text links
```

### Body

- Render `body` as **Markdown** (use existing MDX/remark stack if present)
- **Measure:** max-width `680px` for prose — optimal reading (~65 chars/line)
- **Line-height:** 1.7 body, 1.2 headings
- **Images in markdown:** full-bleed option with caption support
- **Pull quotes:** styled with left border accent

### Reading progress

Thin fixed top bar (2px) showing scroll progress — subtle, agency-standard.

### End of article

- Divider
- Soft CTA: *"Pronta para construir sua marca?"* → link to intake/contact
- **Related posts:** 2 cards same tag (fetch feed with tag filter, exclude current)

### SEO

```tsx
export async function generateMetadata({ params }) {
  const post = await fetchBlogPost(params.slug);
  if (!post) return {};
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    openGraph: {
      images: post.coverImageUrl ? [post.coverImageUrl] : [],
    },
  };
}
```

### 404

Custom page — *"Este artigo não existe ou foi removido."* + link back to `/blog`

---

## A.5 Typography & color (align with jucampos.vercel.app)

```css
--blog-bg: #faf9f7;
--blog-prose: #1a1a1a;
--blog-muted: #6b6560;
--blog-accent: #2c2c2c;
--blog-border: #e8e4df;

--font-display: /* site heading font */;
--font-body: /* site body font */;
```

- Headings: display/serif if site uses it
- Body: clean sans or serif per brand — **match homepage**
- No bright CTA red — monochrome + one accent max

---

## A.6 Motion

- Page enter: fade 200ms
- Images: lazy load + blur placeholder (Next/Image)
- Respect `prefers-reduced-motion`

---

# Part B — Backoffice CMS (`/defined/blog`)

## B.1 GraphQL operations

```graphql
query BlogPosts($filter: DefinedOrganizationBlogPostsFilterInput) {
  definedOrganizationBlogPosts(filter: $filter) {
    id slug title status publishedAt coverImageUrl tags readingTimeMinutes updatedAt
  }
}

query BlogPost($id: String!) {
  definedOrganizationBlogPost(id: $id) {
    id slug title excerpt body coverImageUrl authorName
    status publishedAt tags seoTitle seoDescription readingTimeMinutes
  }
}

mutation CreatePost($input: CreateDefinedOrganizationBlogPostInput!) {
  createDefinedOrganizationBlogPost(input: $input) { id slug status }
}

mutation UpdatePost($input: UpdateDefinedOrganizationBlogPostInput!) {
  updateDefinedOrganizationBlogPost(input: $input) { id slug status updatedAt }
}

mutation PublishPost($input: PublishDefinedOrganizationBlogPostInput!) {
  publishDefinedOrganizationBlogPost(input: $input) { id status publishedAt }
}

mutation ArchivePost($id: String!) {
  archiveDefinedOrganizationBlogPost(id: $id) { id status }
}

mutation DeletePost($id: String!) {
  deleteDefinedOrganizationBlogPost(id: $id)
}
```

All mutations require org header (tenant doc).

---

## B.2 Backoffice UX — list view

Route: `/defined/blog`

```
┌─────────────────────────────────────────────────────────────┐
│  Journal                                    [ + Novo artigo ] │
│  ─────────────────────────────────────────────────────────  │
│  [ Todos ] [ Rascunhos ] [ Publicados ] [ Arquivados ]       │
│                                                             │
│  ┌──────┬────────────────────────────┬──────────┬─────────┐ │
│  │ thumb│ Title                      │ Status   │ ⋮       │ │
│  ├──────┼────────────────────────────┼──────────┼─────────┤ │
│  │ img  │ Como construir marca...    │ Publicado│ Edit    │ │
│  └──────┴────────────────────────────┴──────────┴─────────┘ │
└─────────────────────────────────────────────────────────────┘
```

- Status pills with color (draft=neutral, published=green, archived=gray)
- Click row → editor
- Empty: *"Seu journal está vazio — publique o primeiro artigo."*

---

## B.3 Backoffice UX — editor (split view)

Route: `/defined/blog/new` | `/defined/blog/[id]/edit`

**Layout:** Notion-meets-Medium — **not** a generic form with 20 fields visible.

### Zones

| Zone | Content |
|------|---------|
| **Main column** | Title (large inline input) · Body (markdown editor) |
| **Side panel** | Cover, excerpt, tags, SEO, author, publish |

### Title input

- Placeholder: *"Título do artigo"*
- Auto-generate slug on blur (editable in side panel)
- No separate "save title" — part of document

### Body editor

- Markdown toolbar minimal: **B**, *I*, link, H2, quote, list, image URL
- Live preview toggle (tab: Write | Preview)
- Autosave draft every 30s + on blur → `updateDefinedOrganizationBlogPost`
- Toast: *"Rascunho salvo"* (debounced, non-intrusive)

### Side panel sections (collapsible)

1. **Publicação** — status, publish button, published date read-only
2. **Capa** — URL input + preview thumbnail
3. **Resumo** — excerpt (optional — auto from body if empty)
4. **Tags** — chip input, max 12
5. **SEO** — seoTitle, seoDescription with char counters (70 / 160)
6. **Autor** — authorName default "Juliana Campos"

### Primary actions

| State | Primary button |
|-------|----------------|
| DRAFT | **Publicar** → `publishDefinedOrganizationBlogPost` |
| PUBLISHED | **Atualizar** + link **Ver no site** (opens `/blog/slug`) |
| | Secondary: **Despublicar**, **Arquivar** |

### Publish confirmation

Modal (lightweight):

> Publicar "{title}"?
> O artigo ficará visível em jucampos.vercel.app/blog/{slug}

### Preview

**"Preview"** opens public URL in new tab (if published) or internal preview route with draft banner (optional phase 2).

---

## B.4 Writing experience details (senior UX)

1. **Focus mode** — hide sidebar toggle for distraction-free writing
2. **Keyboard shortcuts** — Cmd+S save, Cmd+Shift+P publish (if published)
3. **Unsaved changes** — `beforeunload` guard when leaving editor
4. **Slug conflict** — show inline error from API, suggest `-2` suffix
5. **Cover image** — paste URL; show broken image helper if 404
6. **Reading time** — display computed value read-only after save
7. **No WYSIWYG bloat** — Markdown keeps agency workflow portable

---

# Part C — File structure (suggested)

```
src/features/blog/
  api/blog-public.ts
  api/blog-admin.graphql.ts
  components/
    BlogIndexPage.tsx
    BlogPostPage.tsx
    BlogCard.tsx
    BlogProse.tsx
    BlogReadingProgress.tsx
    BlogTagChips.tsx
    admin/
      BlogAdminList.tsx
      BlogEditor.tsx
      BlogEditorSidebar.tsx
      BlogPublishDialog.tsx
  hooks/useBlogAutosave.ts
app/blog/page.tsx
app/blog/[slug]/page.tsx
app/defined/blog/page.tsx
app/defined/blog/new/page.tsx
app/defined/blog/[id]/edit/page.tsx
```

---

# Part D — Testing checklist

### Public

- [ ] `/blog` lists published posts for `jucampos`
- [ ] `/blog/[slug]` renders markdown body with good typography
- [ ] SEO metadata + OG image
- [ ] Empty feed → graceful message
- [ ] Mobile reading experience (680px prose)
- [ ] Related posts at bottom

### Backoffice

- [ ] Create draft → autosave → publish
- [ ] Edit published post → visible on public site after revalidate
- [ ] Archive removes from public list
- [ ] Org isolation — only jucampos posts visible
- [ ] "Ver no site" opens correct URL

### Production

- [ ] Nginx CORS on `/public/` if client-side fetch
- [ ] Deploy migration on VPS

---

# Part E — Copy-paste agent prompt

```text
Implement org-scoped marketing blog for jucampos.vercel.app.

Read boxhub-nest-api/docs/:
1) defined-jucampos-blog-frontend-cursor-agent.md (THIS FILE)
2) DEFINED_ORG_BLOG.md
3) defined-jucampos-frontend-cursor-agent-tenant.md

PUBLIC:
- /blog index — editorial 2-col grid, ISR from GET /public/organizations/jucampos/blog
- /blog/[slug] — long-form reading UX: hero, prose max 680px, reading progress, SEO, related posts
- Render body as Markdown; agency-grade typography matching jucampos site

BACKOFFICE (/defined/blog):
- List with status filters
- Split editor: inline title + markdown body + sidebar (cover, tags, SEO, publish)
- Autosave drafts; publish via publishDefinedOrganizationBlogPost
- GraphQL with X-Defined-Organization-Id for jucampos

UX bar: senior design agency — calm, editorial, whitespace, no generic SaaS forms.
Do not create new API endpoints.
```

---

## Phase 2 (optional)

- Rich text / MDX components (callout, gallery)
- Draft preview by staff token
- RSS feed `/blog/feed.xml`
- Image upload to CDN (today: cover URL only)
