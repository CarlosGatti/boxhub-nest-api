# Cursor Agent Script — Defined Frontend: Branding Portfolio + Org Context

Use this document in the **Defined frontend repository** (`defined-website` — the main Defined backoffice + public site).

**Do not modify** the Juliana Campos white-label repo (`jucampos`). That tenant was the **reference implementation** for the patterns below.

Backend **already deployed** in `boxhub-nest-api` — **do not create new API endpoints**.

---

## Read first

| Doc (in `boxhub-nest-api/docs/`) | Purpose |
|----------------------------------|---------|
| [`DEFINED_MULTI_TENANT.md`](./DEFINED_MULTI_TENANT.md) | Tenant model + `X-Defined-Organization-Id` |
| [`defined-backoffice-frontend-cursor-agent-multi-tenant.md`](./defined-backoffice-frontend-cursor-agent-multi-tenant.md) | Workspace switcher + org header wiring |
| [`defined-backoffice-frontend-cursor-agent-full.md`](./defined-backoffice-frontend-cursor-agent-full.md) | CRM + intake baseline |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT auth |
| This file | Branding portfolio editor + public case rendering |

### Reference implementation (read-only)

Validated in the **jucampos** white-label frontend (do not edit that repo from this task):

| Area | Reference path (jucampos) |
|------|---------------------------|
| GraphQL ops + types | `src/features/defined/branding/branding-admin.ts` |
| Case editor (sections + upload panels) | `src/features/defined/branding/BrandingCaseContent.tsx` |
| Edit page shell | `src/app/defined/branding/[id]/page.tsx` |
| Create case | `src/app/defined/branding/new/page.tsx` |
| Public fetch | `src/features/defined/branding/public-branding.ts` |
| Public case page | `src/app/work/[slug]/page.tsx` |
| Media upload REST | `src/lib/media/upload-branding-media.ts` |
| Org header on GraphQL | `src/features/defined/api/graphql.ts` |

### Target repo (Defined) — current state

| Area | Current path (defined-website) | Gap |
|------|--------------------------------|-----|
| GraphQL client | `src/lib/defined-backoffice/graphql.ts` | **Missing** `X-Defined-Organization-Id` header |
| Branding GraphQL | `src/lib/defined-backoffice/branding-graphql.ts` | Ops exist; OK baseline |
| Backoffice detail | `src/app/[locale]/(main)/defined/branding/projects/[slug]/page.tsx` | Monolithic ~1400 lines; URL-only assets; global `acting` busy |
| Public case | `src/components/branding/branding-project-page.tsx` | Rich layout but section order ≠ admin order for media |
| Upload helper | — | **Missing** multipart upload to `/uploads/discart-items` |

---

## Product summary

Defined operators manage **branding portfolio cases** (public work samples) per organization workspace.

Each case = **project** + ordered **sections** (text / palette) + **assets** (files).

### Content model (mandatory — same as backend + jucampos reference)

| Section type | Section stores | Files (assets) |
|--------------|----------------|----------------|
| `COLORS` | `contentJson.palette[]` (name, hex, usage…) | Optional |
| `LOGO` | `title` + `body` (concept / usage rules) | Assets type **`LOGO`** |
| `APPLICATIONS` | `title` + `body` | Assets type **`IMAGE`** |
| `MOCKUPS` | `title` + `body` | Assets type **`MOCKUP`** |
| Other (`OVERVIEW`, `TYPOGRAPHY`, …) | Text (+ optional `contentJson`) | Manual assets if needed |

**Rule:** sections = narrative; images for Logo / Applications / Mockups = **uploaded assets**, not pasted into section body.

### Public rendering rule (critical)

Render sections in **`order` ascending**. For each section:

1. Show section text (and COLORS palette if `type === "COLORS"`).
2. Immediately below, if section type maps to an asset group, show that asset grid:
   - `LOGO` → assets `LOGO`
   - `APPLICATIONS` → assets `IMAGE`
   - `MOCKUPS` → assets `MOCKUP`

Assets without a matching section may appear in a fallback block at the end (fixed order: LOGO → IMAGE → MOCKUP). Generic gallery excludes `LOGO`, `IMAGE`, `MOCKUP` to avoid duplicates.

**Do not** render all logo images before all sections — that breaks reorder UX.

---

## Hard constraints (mandatory)

1. **Scope:** Defined frontend only (`defined-website`). **Never** change `jucampos`.
2. **No global redesign** — reuse shadcn/ui, `DefinedShell`, toast, existing routes.
3. **No new backend endpoints** — GraphQL + existing REST upload only.
4. **Org context required** on every authenticated branding call (`definedBranding*`, `createDefinedBranding*`, etc.).
5. **Public queries** (`definedPublicBranding*`) — **no** org header; optional `$organizationSlug` when tenant-specific.
6. **Per-action busy state** — never one global `acting`/`saving` that disables every button on the page.
7. **Soft reload after save** — refetch project without `loading=true` that unmounts editors (preserves color drafts).
8. **Separate saves:** “Save general data” must not silently claim to save sections/colors.

---

## Step 0 — Organization context (prerequisite)

If `definedGraphQL` in `src/lib/defined-backoffice/graphql.ts` does **not** send `X-Defined-Organization-Id`, implement Phase 3 first (see multi-tenant doc):

1. `myDefinedOrganizations` query after login.
2. `DefinedOrganizationProvider` + workspace switcher in header/sidebar.
3. Persist active org id in `localStorage` (e.g. `defined.activeOrganizationId`).
4. Inject header in `definedGraphQL`:

```typescript
if (orgId) headers["X-Defined-Organization-Id"] = String(orgId);
```

5. Skip header for: auth ops, `myDefinedOrganizations`, `definedIntakeTemplate`, **public** portfolio queries.
6. Friendly errors:
   - `organizationId is required` → “Select a workspace and try again.”
   - `do not have access to this organization` → “No access to this workspace.”

Branding list/create/edit **will fail** without this step after multi-tenant backend deploy.

---

## Step 1 — Media upload helper

Add `src/lib/defined-backoffice/upload-branding-media.ts` (or equivalent):

```typescript
/** POST multipart JWT → { urls: string[] } or string[] */
export async function uploadBrandingMedia(
  file: File,
  token: string,
): Promise<{ relativeUrl: string; absoluteUrl: string }>
```

- Endpoint: `{NEXT_PUBLIC_API_URL}/uploads/discart-items`
- Field name: `files`
- Auth: `Authorization: Bearer ${token}`
- Normalize relative URL to start with `/`
- Return `absoluteUrl = base + relativeUrl` for GraphQL `fileUrl`
- **Note:** server may recompress to JPEG — document in UI; URL fallback for PNG transparency

Ensure production CORS allows the Defined frontend origin on this path.

---

## Step 2 — Extract reusable editor component

Refactor backoffice case editor out of the monolithic `[slug]/page.tsx`.

Suggested structure (adapt to repo conventions):

```
src/components/defined/branding/
  branding-case-content.tsx      # sections + media upload panels
  branding-media-upload-panel.tsx
  branding-colors-editor.tsx     # extract existing ColorPaletteEditor
src/lib/defined-backoffice/
  branding-graphql.ts            # keep / extend ops
  branding-utils.ts              # normalizeHex, parseColorsContentJson, slug helpers
  upload-branding-media.ts
```

### `BrandingMediaUploadPanel` (generic)

One component, configured by props:

| Prop | LOGO block | Applications block | Mockups block |
|------|------------|-------------------|---------------|
| `assetType` | `LOGO` | `IMAGE` | `MOCKUP` |
| `title` | Logos & variations | Applications | Mockups |
| `busyPrefix` | `logo` | `apps` | `mockup` |

Features:

- Drag-and-drop + multi-file select (PNG, JPG, WEBP, SVG)
- Optional URL fallback (`details` disclosure)
- Thumbnail grid + remove per item
- Creates assets via `createDefinedBrandingAsset` with correct `type` and incrementing `order`
- Uses `uploadBrandingMedia` then mutation with returned URL

### `BrandingCaseContent` layout (top → bottom)

1. **Case files** — three upload panels (LOGO, IMAGE, MOCKUP) always visible.
2. **Case content** — linear section list (not grouped by type):
   - COLORS → dedicated palette editor (no raw JSON textarea for operators)
   - LOGO / APPLICATIONS / MOCKUPS → text fields + hint pointing to upload blocks above
   - ↑ ↓ reorder → `reorderDefinedBrandingSections`
   - Per-section save button
3. **Other assets** — generic list for PDF_MANUAL, TYPOGRAPHY, etc. (exclude LOGO/IMAGE/MOCKUP)

### UX fixes (from jucampos validation)

| Anti-pattern | Fix |
|--------------|-----|
| Global `acting` disables all buttons | `busyKey: string \| null` per action (`section-save-${id}`, `logo-upload`, …) |
| Full reload sets `loading=true` | `load({ soft: true })` — keep form mounted |
| Saving general data wipes color drafts | Sync section drafts from server via fingerprint, not on every parent re-render |
| Logo section = paste URLs in section | Upload panel + section text only |
| Slug collision on create | `normalizeBrandingSlug` + retry with suffix on unique constraint |

Slug helpers (copy logic):

```typescript
normalizeBrandingSlug(raw, fallbackTitle?)  // /^[a-z0-9]+(?:-[a-z0-9]+)*$/
withUniqueSlugSuffix(slug)                  // append -xxxx on collision
```

---

## Step 3 — Backoffice pages

Keep existing routes; wire new components.

| Route | Action |
|-------|--------|
| `/defined/branding/projects` | Ensure list uses org-scoped `definedBrandingProjects` |
| `/defined/branding/projects/new` | Require `getStoredOrganizationId()` before create; slug normalize + retry |
| `/defined/branding/projects/[slug]` | Use `BrandingCaseContent`; soft reload; split general form vs sections |

### General data form (unchanged fields)

- title, slug, description, concept, coverImageUrl, brandManualPdfUrl, status
- visibility: isPublic, isFeatured, publishedAt
- Copy: “This button saves general data only. Sections and colors save in their own blocks below.”

### Optional integrations

- Link from client detail → branding projects filtered by `clientId`
- Link from project detail → branding projects filtered by `projectId`

---

## Step 4 — Public portfolio rendering

Files to update:

- `src/components/branding/branding-project-page.tsx` (main public layout)
- `src/app/[locale]/(main)/branding/projects/[slug]/public-branding-project-detail-content.tsx`

### Rendering algorithm

```typescript
const SECTION_ASSET_GROUPS = {
  LOGO: { assetType: "LOGO", label: "Variations", contain: true },
  APPLICATIONS: { assetType: "IMAGE", label: "Applications", contain: false },
  MOCKUPS: { assetType: "MOCKUP", label: "Mockups", contain: false },
};

// Sort sections + assets by order
// For each section in order:
//   render section content
//   if SECTION_ASSET_GROUPS[section.type]: render AssetGrid for that type
// Track rendered asset types; fallback block for orphans
```

Preserve Defined’s existing visual design (hero, typography, local image library fallbacks) — **only fix content ordering and asset attachment**, unless explicitly asked to simplify.

### Public GraphQL

Update queries if backend supports it:

```graphql
definedPublicBrandingProjects(organizationSlug: $organizationSlug, ...)
definedPublicBrandingProjectBySlug(slug: $slug, organizationSlug: $organizationSlug)
```

- **defined-lab** public site: omit slug or pass `defined-lab` per product decision.
- **Tenant sites:** always pass org slug.

---

## Backend operation map (source of truth)

All admin ops require **org context** (header or `$organizationId`).

### Queries

- `definedBrandingProjects(clientId?, projectId?, status?)`
- `definedBrandingProject(id)`
- `definedBrandingProjectBySlug(slug)`
- `definedBrandingProjectsByClient(clientId)`
- `definedBrandingProjectsByProject(projectId)`

### Mutations — project

- `createDefinedBrandingProject(input)`
- `updateDefinedBrandingProject(id, input)`
- `updateDefinedBrandingProjectVisibility(id, input)`
- `archiveDefinedBrandingProject(id)`
- `deleteDefinedBrandingProject(id)`

### Mutations — sections

- `createDefinedBrandingSection(input)` — `brandingProjectId`, `type`, `title`, `body`, `contentJson`, `order`
- `updateDefinedBrandingSection(id, input)`
- `reorderDefinedBrandingSections(input)` — `{ brandingProjectId, sectionIds: Int[] }`
- `deleteDefinedBrandingSection(id)`

### Mutations — assets

- `createDefinedBrandingAsset(input)` — `type`, `name`, `fileUrl`, `fileName`, `mimeType`, `order`
- `updateDefinedBrandingAsset(id, input)`
- `deleteDefinedBrandingAsset(id)`

### Public (no auth)

- `definedPublicBrandingProjects(organizationSlug?, featuredOnly?, take?, skip?)`
- `definedPublicBrandingProjectBySlug(slug, organizationSlug?)`

### REST upload (auth)

- `POST /uploads/discart-items` — multipart `files`, JWT bearer

---

## Enums (GraphQL)

**Section types:** `OVERVIEW`, `CONCEPT`, `LOGO`, `COLORS`, `TYPOGRAPHY`, `VISUAL_IDENTITY`, `APPLICATIONS`, `MOCKUPS`, `DELIVERABLES`, `NOTES`, `CUSTOM`

**Asset types:** `PDF_MANUAL`, `LOGO`, `IMAGE`, `MOCKUP`, `COLOR_PALETTE`, `TYPOGRAPHY`, `SOURCE_FILE`, `EXPORT`, `OTHER`

**Project status (public visibility):** typically `ACTIVE`, `IN_REVIEW`, `COMPLETED` when `isPublic=true`

---

## Acceptance checklist

### Org context

- [ ] Workspace switcher persists across reload
- [ ] Branding list/create/edit send `X-Defined-Organization-Id`
- [ ] Switching workspace changes branding project list

### Backoffice editor

- [ ] Create case with client + slug
- [ ] COLORS section: palette editor saves `contentJson.palette`
- [ ] LOGO / APPLICATIONS / MOCKUPS: text in section; images via upload panels
- [ ] Multi-file drag-drop upload works for each panel
- [ ] Only clicked button shows loading state
- [ ] Section ↑↓ reorder persists; public page reflects order
- [ ] Logo section text appears **above** logo images on public page
- [ ] General save does not wipe unsaved palette edits

### Public site

- [ ] Public case shows sections in admin order
- [ ] Media grids render under matching sections
- [ ] No duplicate LOGO/IMAGE/MOCKUP in generic gallery

### Safety

- [ ] No changes in `jucampos` repo
- [ ] No unrelated module refactors
- [ ] Lint / build pass

---

## Copy-paste prompt for Cursor (defined-website repo)

```md
Implement Defined branding portfolio upgrades in **defined-website** only.
Do NOT modify the jucampos white-label repo.

Read and follow:
1) boxhub-nest-api/docs/DEFINED_MULTI_TENANT.md
2) boxhub-nest-api/docs/defined-backoffice-frontend-cursor-agent-multi-tenant.md
3) boxhub-nest-api/docs/defined-backoffice-frontend-cursor-agent-branding-portfolio.md

Reference (read-only, jucampos): branding-admin.ts, BrandingCaseContent.tsx, upload-branding-media.ts, work/[slug]/page.tsx

Deliver:

**A. Org context (if missing)**
- Wire X-Defined-Organization-Id on definedGraphQL for all authenticated Defined ops
- Workspace provider + switcher per multi-tenant doc

**B. Branding backoffice**
- Extract BrandingCaseContent + BrandingMediaUploadPanel from monolithic projects/[slug] page
- Three upload blocks: LOGO, IMAGE (applications), MOCKUP
- COLORS palette editor (no raw JSON for operators)
- Per-action busyKey; soft reload after mutations
- Slug normalize + collision retry on create

**C. Public portfolio**
- Update branding-project-page (or equivalent) so sections render in order
- Attach LOGO/IMAGE/MOCKUP asset grids immediately after matching sections
- Fallback + generic gallery without duplicates

Constraints:
- Reuse shadcn/ui, DefinedShell, toast, existing routes
- No new backend endpoints
- No global layout redesign
- Additive/refactor scoped to defined/branding + graphql client + public branding components
```

---

## Out of scope (unless explicitly requested)

- Juliana Campos tenant lock (`jucampos` slug) — see `defined-jucampos-frontend-cursor-agent-tenant.md`
- Intake forms — separate doc
- Instagram integration — separate doc
- Org marketing blog — separate doc
- Backend schema changes
