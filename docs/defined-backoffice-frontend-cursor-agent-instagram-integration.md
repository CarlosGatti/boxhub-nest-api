# Cursor Agent Script — Defined: Instagram Homepage (Manual Feed)

Use this document in the **Defined frontend / public site repository** to implement:

1. **Backoffice:** Settings → Tools → Integrations → Instagram (manual curation)
2. **Public site:** Instagram section on the Organization homepage

Backend **already deployed** in `boxhub-nest-api` — **do not create new API endpoints**.

**No Meta OAuth. No business account. No Instagram SDK.**

---

## Read first

| Doc (in `boxhub-nest-api/docs/`) | Purpose |
|----------------------------------|---------|
| [`DEFINED_INSTAGRAM_INTEGRATION.md`](./DEFINED_INSTAGRAM_INTEGRATION.md) | Backend REST contract |
| [`defined-backoffice-frontend-cursor-agent-multi-tenant.md`](./defined-backoffice-frontend-cursor-agent-multi-tenant.md) | Org workspace context (prerequisite) |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT login |
| This file | Full frontend implementation spec |

Backend references:

| Path | Purpose |
|------|---------|
| `src/apps/defined-instagram/controllers/instagram-integration.controller.ts` | Admin REST |
| `src/apps/defined-instagram/controllers/instagram-public.controller.ts` | Public feed |

---

## Product summary

Each **Organization** (tenant) curates a small Instagram-style grid for its **public homepage**.

| Org | Username (display) | Homepage |
|-----|------------------|----------|
| Defined Lab | `@definedlab` | Shows first 6 or 9 curated tiles |
| Another company | Their handle | Completely isolated |

Admin workflow:

1. Set `@username` and optional profile URL
2. Toggle “Show on homepage”
3. Choose grid size: **6** or **9**
4. Add/edit/reorder tiles (image URL, optional link to post, caption)
5. Public site reads cached config — no live Instagram API

This is **NOT** portfolio import, NOT project media, NOT branding backoffice.

---

## Hard constraints (mandatory)

1. **No OAuth, no Meta app, no tokens** — everything is manual REST CRUD.
2. **No Instagram/Meta SDK** on public homepage — render `mediaUrl` / `thumbnailUrl` from API.
3. **No `@stripe/*`, no GraphQL** for this feature — use **REST** only.
4. **Do not modify Portfolio / Projects / Branding modules** — zero coupling.
5. **Admin routes require JWT** + user must be org `OWNER` or `ADMIN` (backend enforces; hide UI for `MEMBER`).
6. **Public homepage uses org `slug`**, not `organizationId` — no auth header.
7. **Prerequisite:** multi-tenant workspace (Phase 3) must provide `activeOrganizationId` for admin UI.
8. **Additive changes only** — do not refactor unrelated modules.

---

## Environment variables (frontend only)

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
# Optional — if public marketing site uses a different base
NEXT_PUBLIC_PUBLIC_API_URL=http://localhost:3000
```

Production:

```env
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_PUBLIC_API_URL=https://www.discart.me
```

No Instagram or encryption keys on the frontend.

---

## Architecture

```mermaid
flowchart LR
  subgraph admin [Backoffice Admin]
    A[Integrations → Instagram] --> B[REST + JWT]
    B --> C[boxhub-nest-api]
    A --> D[Curate tiles CRUD + reorder]
  end

  subgraph public [Public Homepage]
    H[Org homepage by slug] --> I[GET /public/organizations/:slug/instagram]
    I --> J[Render grid 6 or 9]
  end
```

---

## API client

Create `src/lib/defined-instagram-api.ts` (or match your project’s API layer naming).

```typescript
const apiBase = process.env.NEXT_PUBLIC_API_URL!.replace(/\/$/, '');

function authHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

export type SocialMediaType = 'IMAGE' | 'VIDEO' | 'CAROUSEL';

export interface InstagramFeedItem {
  id: string;
  sortOrder: number;
  mediaType: SocialMediaType;
  mediaUrl: string;
  thumbnailUrl?: string | null;
  permalink?: string | null;
  caption?: string | null;
  publishedAt?: string | null;
}

export interface InstagramFeedStatus {
  configured: boolean;
  homepageEnabled: boolean;
  homepageLimit: 6 | 9;
  username?: string | null;
  profileUrl?: string | null;
  items: InstagramFeedItem[];
}

export interface InstagramPublicItem {
  id: string;
  type: SocialMediaType;
  mediaUrl: string;
  thumbnailUrl?: string | null;
  permalink?: string | null;
  caption?: string | null;
  publishedAt?: string | null;
}

export interface InstagramPublicFeed {
  enabled: boolean;
  account?: { username?: string; permalink?: string };
  items: InstagramPublicItem[];
}

export async function fetchInstagramFeedStatus(
  token: string,
  organizationId: number,
): Promise<InstagramFeedStatus> {
  const res = await fetch(
    `${apiBase}/organizations/${organizationId}/integrations/instagram`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateInstagramSettings(
  token: string,
  organizationId: number,
  body: Partial<{
    homepageEnabled: boolean;
    homepageLimit: 6 | 9;
    username: string | null;
    profileUrl: string | null;
  }>,
): Promise<InstagramFeedStatus> {
  const res = await fetch(
    `${apiBase}/organizations/${organizationId}/integrations/instagram`,
    {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify(body),
    },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function createInstagramItem(
  token: string,
  organizationId: number,
  body: {
    mediaType: SocialMediaType;
    mediaUrl: string;
    thumbnailUrl?: string | null;
    permalink?: string | null;
    caption?: string | null;
    publishedAt?: string | null;
  },
): Promise<InstagramFeedItem> {
  const res = await fetch(
    `${apiBase}/organizations/${organizationId}/integrations/instagram/items`,
    {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(body),
    },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateInstagramItem(
  token: string,
  organizationId: number,
  itemId: string,
  body: Partial<{
    mediaType: SocialMediaType;
    mediaUrl: string;
    thumbnailUrl: string | null;
    permalink: string | null;
    caption: string | null;
    publishedAt: string | null;
    sortOrder: number;
  }>,
): Promise<InstagramFeedItem> {
  const res = await fetch(
    `${apiBase}/organizations/${organizationId}/integrations/instagram/items/${itemId}`,
    {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify(body),
    },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteInstagramItem(
  token: string,
  organizationId: number,
  itemId: string,
): Promise<void> {
  const res = await fetch(
    `${apiBase}/organizations/${organizationId}/integrations/instagram/items/${itemId}`,
    { method: 'DELETE', headers: authHeaders(token) },
  );
  if (!res.ok) throw new Error(await res.text());
}

export async function reorderInstagramItems(
  token: string,
  organizationId: number,
  itemIds: string[],
): Promise<InstagramFeedItem[]> {
  const res = await fetch(
    `${apiBase}/organizations/${organizationId}/integrations/instagram/items/reorder`,
    {
      method: 'PUT',
      headers: authHeaders(token),
      body: JSON.stringify({ itemIds }),
    },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchPublicInstagramFeed(
  organizationSlug: string,
): Promise<InstagramPublicFeed> {
  const publicBase =
    process.env.NEXT_PUBLIC_PUBLIC_API_URL?.replace(/\/$/, '') ?? apiBase;
  const res = await fetch(
    `${publicBase}/public/organizations/${organizationSlug}/instagram`,
    { next: { revalidate: 300 } },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
```

---

## Backoffice UI

**Route:** `/organizations/[slug]/settings/integrations` (tab or section: Instagram)

**Access:** `OWNER` and `ADMIN` only. Use org role from workspace context.

### Layout sections

#### 1. Account display (settings form)

| Field | Control | Notes |
|-------|---------|-------|
| Instagram username | text input | e.g. `definedlab` (no `@` required) |
| Profile URL | optional URL | Auto-filled preview: `instagram.com/{username}` |
| Show on homepage | toggle | maps to `homepageEnabled` |
| Grid size | radio 6 / 9 | maps to `homepageLimit` |

**Save** → `PATCH /integrations/instagram` with changed fields.

Show helper text: *Paste image URLs from your posts (right-click → copy image address on instagram.com). No API connection required.*

#### 2. Curated tiles grid

- List `items` sorted by `sortOrder`
- Thumbnail preview using `thumbnailUrl ?? mediaUrl`
- Actions per tile: Edit, Delete
- **Add tile** button → modal/drawer form:

| Field | Required | Notes |
|-------|----------|-------|
| Media type | yes | IMAGE / VIDEO / CAROUSEL |
| Media URL | yes | HTTPS image or video URL |
| Thumbnail URL | no | Defaults to media URL in public API |
| Post link | no | `permalink` — opens Instagram post |
| Caption | no | Optional overlay / alt text |
| Published date | no | ISO date for sorting display |

- Max **20** tiles (backend enforces)
- Warn if `items.length < homepageLimit` while `homepageEnabled` is true

#### 3. Reorder

- Drag-and-drop (dnd-kit, react-beautiful-dnd, or similar)
- On drop → `PUT .../items/reorder` with ordered `itemIds`
- Optimistic UI + rollback on error

#### 4. Empty state

When `configured: false`:

> Connect your Instagram look — add your @username and a few post images. No Meta business account needed.

No “Connect with Instagram” button.

### State management

```typescript
// Pseudocode — adapt to your data layer (React Query, SWR, etc.)
const { data, mutate } = useSWR(
  ['instagram-feed', orgId, token],
  () => fetchInstagramFeedStatus(token, orgId),
);

async function saveSettings(partial) {
  const updated = await updateInstagramSettings(token, orgId, partial);
  mutate(updated, false);
}
```

### Error handling

| Status | UX |
|--------|-----|
| 401 | Redirect to login |
| 403 | “You need admin access for this organization” |
| 400 | Show validation message (e.g. homepageLimit, max items) |
| Network | Retry toast |

---

## Public homepage component

**File suggestion:** `src/components/home/InstagramSection.tsx`

```tsx
// Pseudocode — adapt to your stack (Next.js App Router shown)
export async function InstagramSection({ slug }: { slug: string }) {
  const feed = await fetchPublicInstagramFeed(slug);
  if (!feed.enabled || feed.items.length === 0) return null;

  const cols = feed.items.length <= 6 ? 3 : 3; // 2x3 or 3x3 grid
  return (
    <section aria-label="Instagram">
      <header>
        <h2>@{feed.account?.username}</h2>
        {feed.account?.permalink && (
          <a href={feed.account.permalink} target="_blank" rel="noopener noreferrer">
            Follow on Instagram
          </a>
        )}
      </header>
      <ul className={`grid grid-cols-3 gap-2`}>
        {feed.items.map((item) => (
          <li key={item.id}>
            <a href={item.permalink ?? feed.account?.permalink ?? '#'} target="_blank" rel="noopener noreferrer">
              <img
                src={item.thumbnailUrl ?? item.mediaUrl}
                alt={item.caption ?? 'Instagram post'}
                loading="lazy"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

- Use `<video>` when `type === 'VIDEO'` if you support video tiles
- `enabled: false` → render nothing (no empty box)
- ISR / revalidate ~5 min is fine (`revalidate: 300`)

---

## Navigation / IA

Add under **Settings → Integrations**:

```
Integrations
  └── Instagram (homepage feed)
```

Do **not** add Instagram under Branding or Portfolio.

---

## Testing checklist

### Backoffice

- [ ] MEMBER cannot see edit controls (or gets 403)
- [ ] Save username + enable homepage
- [ ] Add 3 tiles with HTTPS image URLs
- [ ] Reorder tiles — order persists after refresh
- [ ] Edit caption / delete tile
- [ ] Switch homepageLimit 6 ↔ 9
- [ ] 21st tile shows max-items error

### Public site

- [ ] `/public/organizations/{slug}/instagram` returns `enabled: true` with items
- [ ] Disabled feed → section hidden
- [ ] Grid shows at most `homepageLimit` items
- [ ] Links open Instagram post or profile

---

## Copy-paste agent prompt

```
Implement Defined Instagram manual homepage feed in this frontend repo.

Read these backend docs from boxhub-nest-api:
1) docs/DEFINED_INSTAGRAM_INTEGRATION.md
2) docs/defined-backoffice-frontend-cursor-agent-instagram-integration.md
3) docs/defined-backoffice-frontend-cursor-agent-multi-tenant.md (org context)

Requirements:
- Backoffice: Settings → Integrations → Instagram
  - Settings form: username, profileUrl, homepageEnabled, homepageLimit (6|9)
  - CRUD curated tiles + drag reorder
  - NO OAuth, NO Connect button, NO Meta SDK
- Public org homepage: fetch GET /public/organizations/:slug/instagram
  - Render 6 or 9 grid when enabled
- REST only, JWT for admin, use activeOrganizationId from workspace context
- Do not touch Portfolio, Projects, or Branding modules
```

---

## Removed (do not implement)

- `POST .../connect`
- `POST .../sync`
- `DELETE .../` (disconnect)
- OAuth callback handling
- `?instagram=connected` query param handling
- Any reference to `INSTAGRAM_APP_ID`, `INSTAGRAM_APP_SECRET`, `INTEGRATION_ENCRYPTION_KEY`
