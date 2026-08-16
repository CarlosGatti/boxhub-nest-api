# Cursor Agent Script — Audio Spectrum (`audiospectrum`) Tenant + API Integration

Use this in the **Audio Spectrum frontend** (`audiospectrum-next`) to wire **auth**, **tenant lock**, and **REST integrations** against `boxhub-nest-api`.

Same pattern as [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md).

**No self-registration.** Admins are created manually in the database/seed. Frontend exposes **login + forgot/reset password only**.

**Not Instagram OAuth.** Audio Spectrum uses the **gallery posts API** (Instagram-style carousel on the public site). Do not use `/integrations/instagram` endpoints.

---

## Read first

| Doc (in `boxhub-nest-api/docs/`) | Purpose |
|----------------------------------|---------|
| This file | Auth + tenant + request patterns |
| [`DEFINED_AUDIOSPECTRUM_API.md`](./DEFINED_AUDIOSPECTRUM_API.md) | Backend REST reference |
| [`audiospectrum-frontend-cursor-agent.md`](./audiospectrum-frontend-cursor-agent.md) | Full UX (gallery CMS, public viewer, inboxes) |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | Auth GraphQL contract |
| [`defined-jucampos-frontend-cursor-agent-tenant.md`](./defined-jucampos-frontend-cursor-agent-tenant.md) | Reference implementation (adapt slug) |

---

## Org

| Field | Value |
|-------|-------|
| Slug | `audiospectrum` |
| Name | Audio Spectrum Inc. |
| Public site | `https://audiospectrum.com` |
| Admin notification email | `info@audiospectrum.com` |

All data scoped to this org. Never mix with `defined-lab` or `jucampos`.

---

## Environment variables

```env
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_SITE_URL=https://audiospectrum.com

# Tenant lock — CRITICAL
NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum
NEXT_PUBLIC_PUBLIC_ORG_SLUG=audiospectrum
```

Local:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3000/graphql
NEXT_PUBLIC_SITE_URL=http://localhost:3001
NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum
NEXT_PUBLIC_PUBLIC_ORG_SLUG=audiospectrum
```

---

## Standard headers

### GraphQL (auth + org membership)

```http
POST /graphql
Content-Type: application/json
Authorization: Bearer <jwt>
X-Defined-Organization-Id: <audiospectrum org id>   # only for myDefinedOrganizations after login
```

Optional (consistent with other Defined apps):

```http
X-App-Code: DEFINED
```

### Admin REST (gallery + inboxes)

```http
Authorization: Bearer <jwt>
```

Org is in the URL path (`/v1/admin/organizations/audiospectrum/...`) — **no** `X-Defined-Organization-Id` required for REST admin routes.

### Public REST (site visitors)

No auth header. Prefer **Server Components** fetch to avoid CORS.

```http
GET /v1/organizations/audiospectrum/...
Content-Type: application/json   # on POST only
```

### Multipart upload (gallery media)

```http
POST /v1/admin/organizations/audiospectrum/gallery/posts/:id/media
Authorization: Bearer <jwt>
Content-Type: multipart/form-data

files=<binary>   # field name: files (repeat for multiple)
```

---

## Hard constraints

1. **`NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum`** on every deployment.
2. **No signup / register pages** — remove or 404.
3. After login, resolve org **by slug** — never `organizations[0]`.
4. If user is not member of `audiospectrum` → access denied (no fallback).
5. Hide workspace switcher (single-tenant white-label).
6. Slug-scoped `localStorage`: `defined.activeOrganizationId.audiospectrum`.
7. Admin REST + auth GraphQL only — **no** proposals, CRM, branding, Instagram integration modules.

---

# Part 1 — Authentication (GraphQL)

Base URL: `NEXT_PUBLIC_GRAPHQL_URL`

All requests:

```typescript
async function gql<T>(query: string, variables?: Record<string, unknown>, token?: string): Promise<T> {
  const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_URL!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  return json.data as T;
}
```

---

## 1.1 Login

**Route frontend:** `/admin/login`

```graphql
mutation Login($user: LoginUserInput!) {
  login(user: $user) {
    token
    user {
      id
      email
      firstName
      lastName
      apps
    }
  }
}
```

**Variables:**

```json
{
  "user": {
    "email": "admin@example.com",
    "password": "your-password"
  }
}
```

**Success response (data):**

```json
{
  "login": {
    "token": "eyJhbG...",
    "user": {
      "id": 1,
      "email": "admin@example.com",
      "firstName": "Admin",
      "lastName": "User",
      "apps": ["DEFINED", "..."]
    }
  }
}
```

**Post-login checks (mandatory):**

```typescript
const { token, user } = data.login;

// 1. Must have DEFINED app
if (!user.apps?.includes('DEFINED')) {
  throw new AccessDeniedError('NO_DEFINED_APP');
}

// 2. Must be member of audiospectrum org (query below)
const orgs = await fetchMyOrganizations(token);
const tenant = orgs.find((o) => o.slug === 'audiospectrum');
if (!tenant) {
  throw new AccessDeniedError('NOT_TENANT_MEMBER');
}

// 3. Persist session
localStorage.setItem('defined.auth.token', token);
localStorage.setItem('defined.activeOrganizationId.audiospectrum', String(tenant.id));
```

Store token using the **same key/pattern as jucampos** if sharing auth utilities.

---

## 1.2 List organizations (after login)

Required to validate tenant membership.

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
```

**Headers:** `Authorization: Bearer <token>`

**Success:**

```json
{
  "myDefinedOrganizations": [
    {
      "id": 3,
      "name": "Audio Spectrum Inc.",
      "slug": "audiospectrum",
      "legalName": "Audio Spectrum Inc.",
      "myRole": "OWNER"
    }
  ]
}
```

For Audio Spectrum deployment: pick org where `slug === 'audiospectrum'` only.

---

## 1.3 Forgot password

**Route frontend:** `/admin/forgot-password`

```graphql
mutation RequestPasswordReset($email: String!) {
  requestPasswordReset(email: $email) {
    success
    message
  }
}
```

**Variables:**

```json
{ "email": "admin@example.com" }
```

**UI:** always show generic success (anti-enumeration):

> If an account exists, we sent password reset instructions.

---

## 1.4 Reset password

**Route frontend:** `/admin/reset-password?token=<token-from-email>`

```graphql
mutation ResetPassword($token: String!, $password: String!) {
  resetPassword(token: $token, password: $password) {
    success
    message
  }
}
```

**Variables:**

```json
{
  "token": "abc123...",
  "password": "newSecurePassword8+"
}
```

Password rules: minimum **8 characters** (backend validation).

On success → redirect `/admin/login` with toast.

---

## 1.5 Change password (logged-in admin)

There is **no** dedicated "change password while logged in" mutation today.

Use the same **forgot → reset email flow** (`requestPasswordReset`).

Optional future: add settings page link → `/admin/forgot-password`.

---

## 1.6 Logout

No backend revoke endpoint. Frontend only:

```typescript
function logout() {
  localStorage.removeItem('defined.auth.token');
  localStorage.removeItem('defined.activeOrganizationId.audiospectrum');
  // clear any user state in context/store
  router.push('/admin/login');
}
```

---

## 1.7 Error handling

| HTTP / GraphQL | Action |
|----------------|--------|
| 401 / Unauthorized | Clear token → `/admin/login` |
| 403 + `EMAIL_NOT_VERIFIED` | Show verify message (admins should be pre-verified in DB) |
| 403 + missing DEFINED app | Access denied screen |
| 403 + not org member | Tenant access denied screen |

**Access denied copy:**

> You don't have access to the Audio Spectrum admin workspace.
> Contact your administrator or sign in with a different account.

---

# Part 2 — Tenant lock (copy from jucampos)

```typescript
// src/lib/tenant.ts

export const TENANT_ORG_SLUG =
  process.env.NEXT_PUBLIC_DEFINED_ORG_SLUG?.trim() || 'audiospectrum';

export const PUBLIC_ORG_SLUG =
  process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG?.trim() || TENANT_ORG_SLUG;

export function getDefinedOrgStorageKey(): string {
  return `defined.activeOrganizationId.${TENANT_ORG_SLUG}`;
}

export function getAuthTokenKey(): string {
  return 'defined.auth.token'; // match jucampos if shared
}
```

```typescript
function resolveActiveOrganization(
  list: DefinedOrganization[],
): DefinedOrganization | null {
  return list.find((o) => o.slug === TENANT_ORG_SLUG) ?? null;
}
```

Hide workspace switcher:

```typescript
const showWorkspaceSwitcher = !TENANT_ORG_SLUG && organizations.length > 1;
// Audio Spectrum: always false
```

---

# Part 3 — Public REST (no auth)

Base: `${NEXT_PUBLIC_API_URL}/v1/organizations/audiospectrum`

Helper:

```typescript
const API = process.env.NEXT_PUBLIC_API_URL!.replace(/\/$/, '');
const ORG = process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG ?? 'audiospectrum';
const publicBase = `${API}/v1/organizations/${ORG}`;
```

---

## 3.1 Gallery feed

```http
GET /v1/organizations/audiospectrum/gallery/posts?tag=audio&state=MA&q=garden&page=1&per_page=24
```

**Response:**

```json
{
  "data": [
    {
      "id": "uuid",
      "title": "TD Garden — commencement",
      "caption": "Full production for 4,000-person ceremony.",
      "event_date": "2026-05-18",
      "location_label": "Boston, MA",
      "city": "Boston",
      "state_code": "MA",
      "state_name": "Massachusetts",
      "tags": [{ "slug": "audio", "label": "Audio" }],
      "media_count": 6,
      "cover": {
        "id": "uuid",
        "url": "https://.../full.webp",
        "thumb_url": "https://.../thumb.webp",
        "alt": null,
        "width": 2400,
        "height": 1600
      }
    }
  ],
  "meta": { "page": 1, "per_page": 24, "total": 42 }
}
```

---

## 3.2 Gallery post detail (carousel viewer)

```http
GET /v1/organizations/audiospectrum/gallery/posts/:id
```

**Response:**

```json
{
  "id": "uuid",
  "title": "TD Garden — commencement",
  "caption": "...",
  "event_date": "2026-05-18",
  "venue": "TD Garden",
  "city": "Boston",
  "state_code": "MA",
  "state_name": "Massachusetts",
  "location_label": "TD Garden · Boston, MA",
  "tags": [{ "slug": "audio", "label": "Audio" }],
  "media": [
    {
      "id": "uuid",
      "position": 0,
      "url": "https://...",
      "thumb_url": "https://...",
      "alt": null,
      "width": 2400,
      "height": 1600
    }
  ]
}
```

404 if draft or no media.

---

## 3.3 Gallery tags (filters)

```http
GET /v1/organizations/audiospectrum/gallery/tags
```

```json
{
  "data": [
    { "slug": "audio", "label": "Audio" },
    { "slug": "lighting", "label": "Lighting" }
  ]
}
```

---

## 3.4 US states typeahead (admin + optional public)

```http
GET /v1/geo/us-states?q=ma
```

```json
{
  "data": [
    { "code": "MA", "name": "Massachusetts" },
    { "code": "MD", "name": "Maryland" }
  ]
}
```

Empty `q` → all 51 (50 states + DC).

---

## 3.5 Contact form submit

```http
POST /v1/organizations/audiospectrum/forms/contact/submissions
Content-Type: application/json
```

**Body:**

```json
{
  "name": "Jane Doe",
  "email": "jane@venue.com",
  "phone": "+1 (781) 000-0000",
  "subject": "Rental for June",
  "message": "Need PA and lighting for 800 guests."
}
```

**Success (201/200):**

```json
{ "ok": true, "id": "submission-uuid" }
```

**Rate limit (429):** show friendly retry message.

---

## 3.6 Production event — schema + submit

**Schema (optional — render dynamic selects):**

```http
GET /v1/organizations/audiospectrum/forms/production_event
```

```json
{
  "key": "production_event",
  "label": "Production Event Brief",
  "fields": [
    { "name": "name", "type": "string", "required": true, "label": "Name" },
    {
      "name": "event_type",
      "type": "string",
      "required": false,
      "label": "Event type",
      "options": ["Concert / Live Music", "Corporate / Conference", "..."]
    },
    {
      "name": "services",
      "type": "string[]",
      "required": false,
      "label": "Services",
      "options": ["Audio", "Lighting", "Video", "Staging", "Rigging", "SFX"]
    }
  ]
}
```

**Submit:**

```http
POST /v1/organizations/audiospectrum/forms/production_event/submissions
Content-Type: application/json
```

**Body:**

```json
{
  "name": "Jane Doe",
  "email": "jane@venue.com",
  "phone": "+1 (781) 000-0000",
  "company": "Venue Co",
  "event_name": "Spring Concert",
  "event_type": "Concert / Live Music",
  "start_date": "2026-06-01",
  "end_date": "2026-06-02",
  "location": "TD Garden, Boston, MA",
  "attendance": "1,500 – 5,000",
  "setting": "Indoor",
  "services": ["Audio", "Lighting"],
  "budget": "$25,000 – $75,000",
  "comments": "Full PA and lighting package needed."
}
```

**Success:**

```json
{ "ok": true, "id": "submission-uuid" }
```

Validate client-side: `end_date >= start_date`.

---

# Part 4 — Admin REST (JWT required)

Base: `${NEXT_PUBLIC_API_URL}/v1/admin/organizations/audiospectrum`

Helper:

```typescript
function adminHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}
```

On **401** → logout + redirect login.

---

## 4.1 Gallery — list posts

```http
GET /v1/admin/organizations/audiospectrum/gallery/posts?status=draft&page=1&per_page=20
Authorization: Bearer <jwt>
```

`status`: `draft` | `published` (optional filter)

---

## 4.2 Gallery — create post

```http
POST /v1/admin/organizations/audiospectrum/gallery/posts
Authorization: Bearer <jwt>
Content-Type: application/json
```

**Body:**

```json
{
  "title": "TD Garden — commencement",
  "caption": "Full production for a 4,000-person ceremony.",
  "event_date": "2026-05-18",
  "venue": "TD Garden",
  "city": "Boston",
  "state_code": "MA",
  "tag_slugs": ["audio", "lighting", "university"],
  "status": "draft"
}
```

---

## 4.3 Gallery — update / publish

```http
PATCH /v1/admin/organizations/audiospectrum/gallery/posts/:id
Authorization: Bearer <jwt>
Content-Type: application/json
```

**Publish:**

```json
{ "status": "published" }
```

Requires ≥1 uploaded image or API returns 400.

**Unpublish:**

```json
{ "status": "draft" }
```

---

## 4.4 Gallery — upload media

```http
POST /v1/admin/organizations/audiospectrum/gallery/posts/:id/media
Authorization: Bearer <jwt>
Content-Type: multipart/form-data
```

**FormData:**

```typescript
const form = new FormData();
files.forEach((file) => form.append('files', file));
```

**Response:**

```json
{
  "data": [
    {
      "id": "media-uuid",
      "position": 0,
      "url": "https://...",
      "thumb_url": "https://...",
      "alt": null,
      "width": 2400,
      "height": 1600,
      "mime": "image/jpeg"
    }
  ]
}
```

Max 20 images per post. Accepts jpeg, png, webp.

---

## 4.5 Gallery — reorder media (cover = position 0)

```http
PATCH /v1/admin/organizations/audiospectrum/gallery/posts/:id/media/reorder
Authorization: Bearer <jwt>
Content-Type: application/json
```

**Body:**

```json
{
  "media_ids": ["id-second", "id-first", "id-third"]
}
```

First id becomes cover.

---

## 4.6 Gallery — delete media / post

```http
DELETE /v1/admin/organizations/audiospectrum/gallery/media/:mediaId
Authorization: Bearer <jwt>
```

```http
DELETE /v1/admin/organizations/audiospectrum/gallery/posts/:id
Authorization: Bearer <jwt>
```

---

## 4.7 Gallery — tags

```http
GET /v1/admin/organizations/audiospectrum/gallery/tags
Authorization: Bearer <jwt>
```

```http
POST /v1/admin/organizations/audiospectrum/gallery/tags
Authorization: Bearer <jwt>
Content-Type: application/json
```

**Body:**

```json
{ "slug": "broadcast", "label": "Broadcast" }
```

---

## 4.8 Contact inbox

**List:**

```http
GET /v1/admin/organizations/audiospectrum/forms/contact/submissions?status=new&page=1
Authorization: Bearer <jwt>
```

**Detail:**

```http
GET /v1/admin/organizations/audiospectrum/forms/contact/submissions/:id
Authorization: Bearer <jwt>
```

**Mark read / archive:**

```http
PATCH /v1/admin/organizations/audiospectrum/forms/contact/submissions/:id
Authorization: Bearer <jwt>
Content-Type: application/json
```

**Body:**

```json
{ "status": "read" }
```

Status values: `new` | `read` | `archived` (lowercase in API body; stored uppercase in DB).

---

## 4.9 Production event inbox

Same pattern, replace `contact` with `production_event`:

```http
GET  /v1/admin/organizations/audiospectrum/forms/production_event/submissions
GET  /v1/admin/organizations/audiospectrum/forms/production_event/submissions/:id
PATCH /v1/admin/organizations/audiospectrum/forms/production_event/submissions/:id
```

List items include: `name`, `email`, `event_name`, `event_type`, `start_date`, `end_date`, `status`, `created_at`.

---

# Part 5 — Unified API client (recommended)

Create `src/lib/audiospectrum-api.ts`:

```typescript
const API = process.env.NEXT_PUBLIC_API_URL!.replace(/\/$/, '');
const GQL = process.env.NEXT_PUBLIC_GRAPHQL_URL!;
const ORG = process.env.NEXT_PUBLIC_PUBLIC_ORG_SLUG ?? 'audiospectrum';

export const audiospectrumApi = {
  // Auth
  login: (email: string, password: string) =>
    gql<{ login: { token: string; user: AuthUser } }>(LOGIN_MUTATION, { user: { email, password } }),
  myOrganizations: (token: string) =>
    gql<{ myDefinedOrganizations: Org[] }>(MY_ORGS_QUERY, undefined, token),
  requestPasswordReset: (email: string) =>
    gql(REQUEST_RESET_MUTATION, { email }),
  resetPassword: (token: string, password: string) =>
    gql(RESET_PASSWORD_MUTATION, { token, password }),

  // Public REST
  galleryPosts: (params?: Record<string, string | number>) =>
    fetchJson(`${API}/v1/organizations/${ORG}/gallery/posts`, params),
  galleryPost: (id: string) =>
    fetchJson(`${API}/v1/organizations/${ORG}/gallery/posts/${id}`),
  galleryTags: () =>
    fetchJson(`${API}/v1/organizations/${ORG}/gallery/tags`),
  usStates: (q?: string) =>
    fetchJson(`${API}/v1/geo/us-states${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  submitContact: (body: object) =>
    postJson(`${API}/v1/organizations/${ORG}/forms/contact/submissions`, body),
  submitProductionEvent: (body: object) =>
    postJson(`${API}/v1/organizations/${ORG}/forms/production_event/submissions`, body),
  productionEventSchema: () =>
    fetchJson(`${API}/v1/organizations/${ORG}/forms/production_event`),

  // Admin REST
  adminGalleryPosts: (token: string, params?: Record<string, string>) =>
    adminFetch(token, `/gallery/posts`, params),
  adminCreatePost: (token: string, body: object) =>
    adminPost(token, `/gallery/posts`, body),
  adminUpdatePost: (token: string, id: string, body: object) =>
    adminPatch(token, `/gallery/posts/${id}`, body),
  adminUploadMedia: (token: string, postId: string, files: File[]) =>
    adminUpload(token, `/gallery/posts/${postId}/media`, files),
  adminReorderMedia: (token: string, postId: string, mediaIds: string[]) =>
    adminPatch(token, `/gallery/posts/${postId}/media/reorder`, { media_ids: mediaIds }),
  // ... inbox helpers
};

const adminBase = `${API}/v1/admin/organizations/${ORG}`;
```

---

# Part 6 — Admin routes (frontend)

| Route | API used |
|-------|----------|
| `/admin/login` | GraphQL `login` |
| `/admin/forgot-password` | GraphQL `requestPasswordReset` |
| `/admin/reset-password` | GraphQL `resetPassword` |
| `/admin/gallery` | REST admin gallery list |
| `/admin/gallery/[id]` | REST admin gallery CRUD + upload |
| `/admin/contact` | REST contact submissions |
| `/admin/production` | REST production_event submissions |

**Do not implement:** `/admin/signup`, `/register`, `/defined/clients`, proposals, Instagram integration.

---

# Part 7 — Legacy removal

| Remove | Replace with |
|--------|--------------|
| Sanity `gallery` GROQ | `GET .../gallery/posts` |
| `/api/contact-mail` | `POST .../forms/contact/submissions` |
| `/api/production-mail` | `POST .../forms/production_event/submissions` |

---

# Part 8 — Testing checklist

### Auth

- [ ] Login with seeded admin works
- [ ] No signup page exists
- [ ] Forgot + reset password flow works
- [ ] User without `DEFINED` app → denied
- [ ] User without `audiospectrum` membership → denied
- [ ] Logout clears token

### Tenant

- [ ] `localStorage` key = `defined.activeOrganizationId.audiospectrum`
- [ ] No workspace switcher
- [ ] No data from other orgs

### Gallery

- [ ] Upload → publish → visible on public `GET .../gallery/posts`
- [ ] Reorder changes cover
- [ ] Draft hidden on public site

### Forms

- [ ] Public submit → appears in admin inbox
- [ ] PATCH status works

---

# Copy-paste agent prompt

```
Implement Audio Spectrum API integrations in audiospectrum-next (same pattern as jucampos tenant doc).

Read from boxhub-nest-api/docs/:
1) defined-audiospectrum-frontend-cursor-agent-tenant.md (this spec — auth + requests)
2) audiospectrum-frontend-cursor-agent.md (full UX)
3) DEFINED_AUDIOSPECTRUM_API.md (backend reference)
4) defined-jucampos-frontend-cursor-agent-tenant.md (reference)

Requirements:
- NEXT_PUBLIC_DEFINED_ORG_SLUG=audiospectrum
- Login ONLY (NO signup/register) at /admin/login
- Forgot password + reset password (GraphQL — same as jucampos)
- After login: myDefinedOrganizations → lock to slug audiospectrum
- Admin gallery via REST /v1/admin/organizations/audiospectrum/gallery/*
- Public gallery + forms via REST /v1/organizations/audiospectrum/*
- Bearer JWT on all admin REST calls
- Slug-scoped localStorage for org id
- Remove Sanity gallery + SendGrid API routes
- NOT Instagram OAuth — use gallery posts API for Instagram-style carousel UX
```

---

## Operator: create admin in DB

```bash
cd boxhub-nest-api
npm run seed:defined-organizations   # AUDIOSPECTRUM_OWNER_EMAIL=admin@example.com
npm run seed:audiospectrum
```

User must exist in `User` table with that email before seed grants OWNER on org `audiospectrum`.
