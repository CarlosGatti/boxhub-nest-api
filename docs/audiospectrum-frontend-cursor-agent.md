# Cursor Agent Script — Audio Spectrum (`audiospectrum-next`)

Implement the **public marketing site** + **private admin CMS** in the **`audiospectrum-next`** repo (Next.js).

Backend is ready in `boxhub-nest-api` — **do not invent new API endpoints**.

**No proposals. No marketing pipeline. No user self-registration.**

---

## Read first

| Doc (in `boxhub-nest-api/docs/`) | Purpose |
|----------------------------------|---------|
| [`defined-audiospectrum-frontend-cursor-agent-tenant.md`](./defined-audiospectrum-frontend-cursor-agent-tenant.md) | **Auth + tenant lock + request patterns** (start here — like jucampos) |
| [`DEFINED_AUDIOSPECTRUM_API.md`](./DEFINED_AUDIOSPECTRUM_API.md) | REST contracts (gallery + forms + geo) |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | Login + password reset (GraphQL) |
| [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md) | Tenant lock pattern (adapt for `audiospectrum`) |
| [`defined-backoffice-frontend-cursor-agent-instagram-integration.md`](./defined-backoffice-frontend-cursor-agent-instagram-integration.md) | Reference for manual media curation UX |
| [`defined-jucampos-blog-frontend-cursor-agent.md`](./defined-jucampos-blog-frontend-cursor-agent.md) | Reference for senior CMS list/editor UX |
| This file | Full frontend spec |

---

## Product scope

| Surface | Routes | Auth |
|---------|--------|------|
| **Public site** | `/`, `/gallery`, `/gallery/[id]`, `/contact`, `/production/quote` | None |
| **Admin CMS** | `/admin/*` | JWT (Defined app) |

Admin capabilities (only these):

1. **Gallery** — create posts, upload carousel images, reorder, publish/unpublish
2. **Contact inbox** — list/read/archive submissions
3. **Production event inbox** — list/read/archive briefs

Admins are **created manually** on the backend (seed). There is **no sign-up screen**.

---

## Hard constraints

1. **`NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum`** on every deployment.
2. **No `/signup`, `/register`, or public account creation** — hide/remove if they exist from a template.
3. **No proposals, quotes, CRM clients, branding portfolio, or Defined Lab modules.**
4. Gallery admin uses **REST** `/v1/admin/organizations/audiospectrum/...` — not GraphQL.
5. Auth uses existing **GraphQL** `login`, `requestPasswordReset`, `resetPassword` (same as jucampos / Defined backoffice).
6. Public reads use **REST** `/v1/organizations/audiospectrum/...` — prefer **Server Components** fetch.
7. **Additive changes** — preserve Audio Spectrum brand/design on the public site; admin can have its own dark, focused shell.
8. After login, verify membership of org `audiospectrum` — if missing → access denied (no fallback to another org).

---

## Environment

```env
# API
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql

# Tenant lock
NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum
NEXT_PUBLIC_PUBLIC_ORG_SLUG=audiospectrum

# Public site URL (password reset emails, "View on site" links)
NEXT_PUBLIC_SITE_URL=https://audiospectrum.com
```

Local dev:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3000/graphql
ENABLE_LOCAL_CORS=true   # on API only
```

---

## Architecture

```mermaid
flowchart TB
  subgraph public [Public site]
    PG[Gallery grid + viewer]
    FC[Contact form]
    FP[Production event form]
  end

  subgraph admin [Admin CMS /admin]
    LG[Login + forgot password]
    GL[Gallery manager]
    IN[Form inboxes]
  end

  subgraph api [boxhub-nest-api]
    REST_P["/v1/organizations/audiospectrum/*"]
    REST_A["/v1/admin/organizations/audiospectrum/*"]
    GQL["/graphql login + myDefinedOrganizations"]
  end

  PG --> REST_P
  FC --> REST_P
  FP --> REST_P
  LG --> GQL
  GL --> REST_A
  IN --> REST_A
  REST_A --> GQL
```

---

# Part A — Authentication (admin only)

Reuse the **exact auth patterns** from jucampos / Defined backoffice. Read `defined-auth-contract-for-frontend.md`.

## A.1 Routes

| Route | Purpose | Notes |
|-------|---------|-------|
| `/admin/login` | Sign in | Primary entry |
| `/admin/forgot-password` | Request reset email | GraphQL `requestPasswordReset` |
| `/admin/reset-password` | Set new password | Query `?token=` from email link |
| `/admin` | Dashboard redirect | → `/admin/gallery` |

**Do not implement:**

- `/admin/signup`, `/register`, `/sign-up`
- Email verification flow for new users (admins are pre-created and verified)

If the repo has a generic auth template with signup, **remove from navigation** and return 404 or redirect to login.

## A.2 Login page UX

Design target: **quiet, premium, broadcast-industry** — dark background, single centered card, no clutter.

```
┌────────────────────────────────────────────┐
│                                            │
│         [ Audio Spectrum wordmark ]        │
│                                            │
│    ┌──────────────────────────────────┐    │
│    │  Admin sign in                   │    │
│    │  Email                           │    │
│    │  Password              [Show]    │    │
│    │  [ Sign in ]                     │    │
│    │  Forgot password?                │    │
│    └──────────────────────────────────┘    │
│                                            │
│    ← Back to audiospectrum.com             │
└────────────────────────────────────────────┘
```

Behavior:

1. `login` mutation with email + password
2. Store JWT using **existing project pattern** (`localStorage` / cookie — match jucampos)
3. Verify `user.apps` includes `"DEFINED"` — else show *"This account does not have admin access."*
4. Fetch `myDefinedOrganizations` (GraphQL) — find org where `slug === 'audiospectrum'`
5. If not a member → access denied screen (same copy pattern as jucampos tenant doc)
6. Persist org id in slug-scoped key: `defined.activeOrganizationId.audiospectrum`
7. Redirect to `/admin/gallery`

Errors:

- Invalid credentials → inline message, no stack trace
- 403 app denied → dedicated state with logout link
- Network error → retry button

## A.3 Forgot / reset password

Same flow as other Defined apps:

**Forgot** (`/admin/forgot-password`):

```graphql
mutation RequestPasswordReset($email: String!) {
  requestPasswordReset(email: $email) { success message }
}
```

Always show generic success: *"If an account exists, we sent reset instructions."*

**Reset** (`/admin/reset-password?token=...`):

```graphql
mutation ResetPassword($token: String!, $password: String!) {
  resetPassword(token: $token, password: $password) { success message }
}
```

- Password strength indicator (min 8 chars, match confirm field)
- Success → redirect to `/admin/login` with toast

## A.4 Admin route guard

Middleware or layout guard on `/admin/*` (except login, forgot, reset):

```typescript
// Pseudocode — adapt to repo conventions
const PUBLIC_ADMIN_ROUTES = ['/admin/login', '/admin/forgot-password', '/admin/reset-password'];

export function AdminGuard({ children }) {
  const token = getAuthToken();
  if (!token) redirect('/admin/login');
  if (!userHasDefinedApp()) return <AccessDenied />;
  if (!userIsAudiospectrumMember()) return <TenantAccessDenied />;
  return children;
}
```

On 401 from any admin API call → clear token, redirect to login.

## A.5 Admin shell layout

Minimal sidebar — **not** the full Defined CRM:

```
┌──────────┬─────────────────────────────────────────┐
│ AS Admin │  Gallery                    [Logout]    │
│          │  ─────────────────────────────────────  │
│ Gallery  │                                         │
│ Contact  │         { page content }                │
│ Production│                                        │
│          │                                         │
│ View site→│                                        │
└──────────┴─────────────────────────────────────────┘
```

- Dark sidebar `#0a0a0a`, content area `#111` or `#fafafa` (pick one system and stay consistent)
- Active nav indicator — 2px accent line (brand red or electric blue — match site accent)
- **View site** opens `NEXT_PUBLIC_SITE_URL/gallery` in new tab
- No workspace switcher (single tenant)

---

# Part B — API client layer

Create `src/lib/audiospectrum-api.ts` (or match repo conventions).

```typescript
const apiBase = process.env.NEXT_PUBLIC_API_URL!.replace(/\/$/, '');
const ORG = process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG ?? 'audiospectrum';

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

// ─── Public (no auth) ───

export async function fetchGalleryPosts(params?: {
  tag?: string;
  state?: string;
  q?: string;
  page?: number;
  per_page?: number;
}) {
  const qs = new URLSearchParams();
  if (params?.tag) qs.set('tag', params.tag);
  if (params?.state) qs.set('state', params.state);
  if (params?.q) qs.set('q', params.q);
  if (params?.page) qs.set('page', String(params.page));
  if (params?.per_page) qs.set('per_page', String(params.per_page));

  const res = await fetch(
    `${apiBase}/v1/organizations/${ORG}/gallery/posts?${qs}`,
    { next: { revalidate: 60 } },
  );
  if (!res.ok) throw new Error('Gallery unavailable');
  return res.json(); // { data, meta }
}

export async function fetchGalleryPost(id: string) {
  const res = await fetch(
    `${apiBase}/v1/organizations/${ORG}/gallery/posts/${id}`,
    { next: { revalidate: 60 } },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Post unavailable');
  return res.json();
}

export async function fetchGalleryTags() {
  const res = await fetch(
    `${apiBase}/v1/organizations/${ORG}/gallery/tags`,
    { next: { revalidate: 300 } },
  );
  if (!res.ok) throw new Error('Tags unavailable');
  return res.json(); // { data: [{ slug, label }] }
}

export async function fetchUsStates(q?: string) {
  const qs = q ? `?q=${encodeURIComponent(q)}` : '';
  const res = await fetch(`${apiBase}/v1/geo/us-states${qs}`);
  if (!res.ok) throw new Error('States unavailable');
  return res.json(); // { data: [{ code, name }] }
}

export async function submitContactForm(body: Record<string, string>) {
  const res = await fetch(
    `${apiBase}/v1/organizations/${ORG}/forms/contact/submissions`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  );
  if (res.status === 429) throw new Error('RATE_LIMIT');
  if (!res.ok) throw new Error(await res.text());
  return res.json(); // { ok, id }
}

export async function fetchProductionEventSchema() {
  const res = await fetch(
    `${apiBase}/v1/organizations/${ORG}/forms/production_event`,
  );
  if (!res.ok) throw new Error('Schema unavailable');
  return res.json();
}

export async function submitProductionEventForm(body: Record<string, unknown>) {
  const res = await fetch(
    `${apiBase}/v1/organizations/${ORG}/forms/production_event/submissions`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  );
  if (res.status === 429) throw new Error('RATE_LIMIT');
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ─── Admin (JWT) ───

export async function adminFetchGalleryPosts(token: string, params?: { status?: string; page?: number }) {
  const qs = new URLSearchParams();
  if (params?.status) qs.set('status', params.status);
  if (params?.page) qs.set('page', String(params.page));
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts?${qs}`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function adminCreateGalleryPost(token: string, body: Record<string, unknown>) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts`,
    { method: 'POST', headers: { ...authHeaders(token), 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function adminGetGalleryPost(token: string, id: string) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts/${id}`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function adminUpdateGalleryPost(token: string, id: string, body: Record<string, unknown>) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts/${id}`,
    { method: 'PATCH', headers: { ...authHeaders(token), 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function adminDeleteGalleryPost(token: string, id: string) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts/${id}`,
    { method: 'DELETE', headers: authHeaders(token) },
  );
  if (!res.ok) throw new Error(await res.text());
}

export async function adminUploadGalleryMedia(token: string, postId: string, files: File[]) {
  const form = new FormData();
  for (const file of files) form.append('files', file);
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts/${postId}/media`,
    { method: 'POST', headers: authHeaders(token), body: form },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json(); // { data: media[] }
}

export async function adminReorderGalleryMedia(token: string, postId: string, mediaIds: string[]) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/posts/${postId}/media/reorder`,
    { method: 'PATCH', headers: { ...authHeaders(token), 'Content-Type': 'application/json' }, body: JSON.stringify({ media_ids: mediaIds }) },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function adminDeleteGalleryMedia(token: string, mediaId: string) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/media/${mediaId}`,
    { method: 'DELETE', headers: authHeaders(token) },
  );
  if (!res.ok) throw new Error(await res.text());
}

export async function adminFetchGalleryTags(token: string) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/gallery/tags`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Form inboxes — same pattern for contact + production_event
export async function adminFetchFormSubmissions(
  token: string,
  formKey: 'contact' | 'production_event',
  params?: { status?: string; page?: number },
) {
  const qs = new URLSearchParams();
  if (params?.status) qs.set('status', params.status);
  if (params?.page) qs.set('page', String(params.page));
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/forms/${formKey}/submissions?${qs}`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function adminPatchSubmissionStatus(
  token: string,
  formKey: 'contact' | 'production_event',
  id: string,
  status: 'new' | 'read' | 'archived',
) {
  const res = await fetch(
    `${apiBase}/v1/admin/organizations/${ORG}/forms/${formKey}/submissions/${id}`,
    { method: 'PATCH', headers: { ...authHeaders(token), 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) },
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
```

---

# Part C — Admin Gallery CMS (senior UX)

Design benchmark: **Netflix content manager meets Instagram Creator Studio** — fast, visual, zero friction for non-technical admins posting event photos.

Route map:

| Route | Purpose |
|-------|---------|
| `/admin/gallery` | Post list (draft / published tabs) |
| `/admin/gallery/new` | Create post + upload flow |
| `/admin/gallery/[id]` | Edit post, media carousel, publish |

## C.1 List view (`/admin/gallery`)

```
┌─────────────────────────────────────────────────────────────────┐
│  Gallery                                    [ + New post ]       │
│  [ All ] [ Drafts ] [ Published ]              Search...         │
│                                                                 │
│  ┌────────┬─────────────────────────┬──────────┬──────┬──────┐ │
│  │ cover  │ TD Garden — commencement│ Published│ 6 📷 │  ⋮   │ │
│  │ thumb  │ Boston, MA · audio      │ May 2026 │      │      │ │
│  ├────────┼─────────────────────────┼──────────┼──────┼──────┤ │
│  │ ...    │                         │ Draft    │ 2 📷 │      │ │
│  └────────┴─────────────────────────┴──────────┴──────┴──────┘ │
└─────────────────────────────────────────────────────────────────┘
```

- **Card row** (not dense table) — visual-first like Netflix "My List"
- Cover thumbnail 72×72, rounded 8px
- Carousel badge when `media_count > 1`
- Status pill: draft = amber, published = green
- Row click → editor
- Kebab menu: Publish / Unpublish / Delete (confirm modal)
- Empty state: *"No posts yet — showcase your first event."* + CTA
- Skeleton loaders on fetch (shimmer, not spinners)

## C.2 Post editor (`/admin/gallery/[id]` and `/new`)

**Two-column layout** on desktop; stacked on mobile.

```
┌──────────────────────────────┬─────────────────────┐
│  MEDIA CAROUSEL (hero)       │  DETAILS            │
│  ┌────┐ ┌────┐ ┌────┐ ┌ ─── │  Title *            │
│  │ 1  │ │ 2  │ │ 3  │ │ +  │  Caption            │
│  └────┘ └────┘ └────┘ └──── │  Event date         │
│  Drag to reorder · Cover = #1│  Venue              │
│                              │  City               │
│  [ Drop images here ]        │  State (typeahead)  │
│  or click to browse          │  Tags (multi)       │
│                              │                     │
│                              │  [ Save draft ]     │
│                              │  [ Publish ▶ ]      │
└──────────────────────────────┴─────────────────────┘
```

### Media zone (critical — exemplar UX)

1. **Dropzone**
   - Full-width dashed area below filmstrip
   - Accept `image/jpeg`, `image/png`, `image/webp`
   - Drag-over: border glow + scale 1.01
   - Multi-file drop supported (up to 20 total per post)
   - Click opens native file picker (`multiple`)

2. **Upload progress**
   - Per-file progress bars stacked (like Google Drive)
   - Optimistic thumbnails from `URL.createObjectURL` until server returns
   - On complete: replace with `thumb_url` from API
   - Failed upload: red state + retry per file

3. **Filmstrip reorder**
   - Horizontal scrollable strip of thumbnails
   - **Drag-and-drop** reorder (`@dnd-kit/core` or existing project DnD lib)
   - First position = **Cover** — badge "Cover" on index 0
   - On drop end → debounced `PATCH .../media/reorder` with ordered ids
   - Keyboard: arrow keys move selection (accessibility)

4. **Delete media**
   - Hover × on thumbnail → confirm "Remove this image?"
   - Updates cover automatically if first image removed

5. **Lightbox preview**
   - Click thumbnail → fullscreen preview with arrow navigation (admin-only sanity check)

### Details panel

| Field | Component |
|-------|-----------|
| Title | Required text input |
| Caption | Textarea, optional, Instagram-style helper text |
| Event date | Date picker |
| Venue | Text |
| City | Text |
| State | **Typeahead** → `GET /v1/geo/us-states?q=` — stores `state_code` + displays name |
| Tags | Multi-select chips from admin tags endpoint; show `#slug` preview |

### Save / publish flow

| Action | Behavior |
|--------|----------|
| **Save draft** | `PATCH` with `status: "draft"` — toast *"Draft saved"* |
| **Publish** | Requires ≥1 uploaded image; `PATCH` with `status: "published"` |
| **Unpublish** | `status: "draft"` |
| **Delete post** | Confirm modal → `DELETE` → redirect to list |

Publish modal:

> Publish **"{title}"**?
> It will appear on audiospectrum.com/gallery immediately.

After publish: show **View on site** link → `/gallery/{id}`.

### New post flow

1. `/admin/gallery/new` → minimal form (title required) → `POST` creates draft → redirect to `/admin/gallery/[id]`
2. User lands on editor ready to upload — **never** block upload behind a separate "save first" if API requires id (create draft on mount with placeholder title if needed)

### Autosave

- Debounce 2s on metadata fields → silent `PATCH`
- Visual indicator: *"Saving…"* / *"Saved"* (top-right, subtle — like Notion)

## C.3 Motion & polish (Netflix bar)

- Transitions 200–300ms ease-out
- `prefers-reduced-motion`: disable parallax / scale
- Focus rings on all interactive elements
- Toast notifications bottom-right, auto-dismiss 4s
- No blocking full-page reloads — use optimistic UI where safe

---

# Part D — Admin form inboxes

## D.1 Contact (`/admin/contact`)

Split-view inbox (Gmail-style):

```
┌──────────────┬────────────────────────────────────┐
│ Submissions  │  Jane Doe · jane@venue.com         │
│ [New][Read]  │  Subject: Rental for June          │
│              │  Phone: +1 781...                  │
│ ● Jane Doe   │  ─────────────────────────────     │
│   2h ago     │  Message body...                   │
│ ○ John Smith │                                    │
│              │  [ Mark read ] [ Archive ]         │
└──────────────┴────────────────────────────────────┘
```

- Unread (`new`) — bold row + dot indicator
- Opening submission → auto `PATCH status: read` (optional but recommended)
- Archive removes from default list (filter tab "Archived")

## D.2 Production events (`/admin/production`)

Same inbox pattern. List columns: name, event_name, dates, event_type, status.

Detail shows full payload JSON fields formatted:

- Event type, attendance, setting, services (chips), budget, comments
- Location as plain text

---

# Part E — Public site

Replace legacy Sanity gallery + SendGrid API routes.

## E.1 Gallery index (`/gallery`)

**UX target:** cinematic grid — large imagery, minimal chrome, broadcast/portfolio feel (think live event recap sites + Instagram discovery).

- Masonry or uniform grid (3 col desktop, 2 tablet, 1 mobile)
- Each cell = **one post** (cover image)
- Carousel icon overlay when `media_count > 1`
- Hover: subtle zoom + title fade-in
- Filters: tag chips + state dropdown + search
- Infinite scroll or "Load more" using `meta.page` / `meta.total`
- ISR/revalidate 60s

## E.2 Gallery viewer (`/gallery/[id]` or modal overlay)

Full-screen **post viewer** (not single-photo lightbox):

```
┌─────────────────────────────────────────────────┐
│  [ × ]                              2 / 6       │
│                                                 │
│         ←    [  carousel image  ]    →           │
│                    ● ○ ○ ○ ○ ○                  │
│                                                 │
│  TD Garden — commencement                       │
│  Full production for 4,000-person ceremony.   │
│  TD Garden · Boston, MA · May 18, 2026         │
│  #audio #lighting #university                 │
└─────────────────────────────────────────────────┘
```

- Swipe on touch, arrow keys on desktop, dot navigation
- Preload `position ± 1` images
- URL-sync: direct link `/gallery/[id]` works
- 404 custom page for drafts / missing
- `prefers-reduced-motion`: instant cut, no slide animation

## E.3 Contact form (`/contact`)

POST to API. Remove `/api/contact-mail` SendGrid route after migration.

- Success: *"Thanks — we'll be in touch shortly."*
- 429: *"Please wait a moment before submitting again."*

## E.4 Production event form (`/production/quote`)

1. Load schema: `GET .../forms/production_event` → render selects from `fields[].options`
2. POST submission
3. Validate `end_date >= start_date` client-side
4. Remove `/api/production-mail` after migration

---

# Part F — Tenant isolation

Copy pattern from `defined-jucampos-frontend-cursor-agent-tenant.md`:

```typescript
export const TENANT_ORG_SLUG = 'audiospectrum';

export function getDefinedOrgStorageKey() {
  return `defined.activeOrganizationId.${TENANT_ORG_SLUG}`;
}
```

After login → resolve org by slug, never `organizations[0]`.

Access denied copy:

> You don't have access to the Audio Spectrum admin workspace.
> Contact your administrator or sign in with a different account.

---

# Part G — Suggested file structure

```
src/features/admin/
  auth/
    AdminLoginPage.tsx
    AdminForgotPasswordPage.tsx
    AdminResetPasswordPage.tsx
    useAdminAuth.ts
    AdminGuard.tsx
  layout/
    AdminShell.tsx
    AdminNav.tsx
  gallery/
    GalleryListPage.tsx
    GalleryEditorPage.tsx
    components/
      MediaFilmstrip.tsx
      MediaDropzone.tsx
      UploadProgressList.tsx
      StateTypeahead.tsx
      TagMultiSelect.tsx
      PublishDialog.tsx
    hooks/
      useGalleryAutosave.ts
      useMediaReorder.ts
  inbox/
    ContactInboxPage.tsx
    ProductionInboxPage.tsx
    SubmissionDetail.tsx

src/features/gallery/
  components/
    GalleryGrid.tsx
    GalleryFilters.tsx
    GalleryViewer.tsx
    GalleryCarousel.tsx
  api/  (re-export audiospectrum-api)

src/lib/
  audiospectrum-api.ts
  auth.ts              (reuse from jucampos if present)
  tenant.ts

app/gallery/page.tsx
app/gallery/[id]/page.tsx
app/contact/page.tsx
app/production/quote/page.tsx
app/admin/login/page.tsx
app/admin/forgot-password/page.tsx
app/admin/reset-password/page.tsx
app/admin/gallery/page.tsx
app/admin/gallery/new/page.tsx
app/admin/gallery/[id]/page.tsx
app/admin/contact/page.tsx
app/admin/production/page.tsx
```

Adapt paths to existing repo conventions — **do not force refactor** if structure differs.

---

# Part H — Migration checklist (legacy → API)

| Remove / replace | With |
|------------------|------|
| Sanity `*[_type == "gallery"]` | `fetchGalleryPosts` |
| `/api/contact-mail` | `submitContactForm` |
| `/api/production-mail` | `submitProductionEventForm` |
| Any signup route in admin | 404 or redirect to login |

---

# Part I — Testing checklist

### Auth

- [ ] Login works for seeded admin (`AUDIOSPECTRUM_OWNER_EMAIL`)
- [ ] No signup page accessible
- [ ] Forgot password sends email (or shows generic success)
- [ ] Reset password with token works
- [ ] Non-member user → access denied
- [ ] User without DEFINED app → access denied
- [ ] Logout clears token

### Admin gallery

- [ ] Create draft post
- [ ] Upload 1 image → publish → visible on public `/gallery`
- [ ] Upload 6 images → public detail shows ordered carousel
- [ ] Reorder changes cover (position 0)
- [ ] Delete image updates cover
- [ ] Draft not visible publicly
- [ ] State typeahead finds "MA" / "mass"
- [ ] Tag filter on public site works after publish

### Admin inbox

- [ ] Public contact submit → appears in admin
- [ ] Mark read / archive works
- [ ] Production event submit → appears with all fields

### Public

- [ ] Gallery grid + viewer UX smooth on mobile
- [ ] Keyboard navigation in viewer
- [ ] Forms submit without SendGrid routes
- [ ] CORS on Vercel preview + production

---

# Copy-paste agent prompt

```
Implement Audio Spectrum public site + admin CMS in audiospectrum-next.

Read from boxhub-nest-api/docs/:
1) audiospectrum-frontend-cursor-agent.md (this spec — full UX)
2) DEFINED_AUDIOSPECTRUM_API.md (REST contracts)
3) defined-auth-contract-for-frontend.md (login + password reset)
4) defined-jucampos-frontend-cursor-agent-tenant.md (tenant lock pattern)

Requirements:
- NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum
- Admin at /admin/* with login ONLY (NO signup/register pages)
- Forgot password + reset password (same GraphQL as Defined/jucampos)
- Gallery admin: upload multiple images, drag reorder, publish — Netflix-level UX
- Form inboxes: contact + production_event
- Public: Instagram-style post gallery (carousel viewer), contact + production forms via API
- Remove Sanity gallery + SendGrid API routes after migration
- No proposals, CRM, or Defined Lab modules
- Verify audiospectrum org membership after login; access denied if not member
```

---

## Backend seeds (operator)

```bash
cd boxhub-nest-api
npm run prisma:migrate
AUDIOSPECTRUM_OWNER_EMAIL="admin@example.com" npm run seed:defined-organizations
npm run seed:audiospectrum
```

Admin must exist as a user with that email before seed grants OWNER.
