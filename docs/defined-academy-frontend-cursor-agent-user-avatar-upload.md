# Cursor Agent Script — User Profile Avatar Upload (Frontend)

Use this in the **RE-Quest Academy frontend** (or any app in the monorepo that shares `boxhub-nest-api` auth) to implement **user profile photo upload**.

Backend **already exists** — same endpoint used by Discart-me, QRACK, Bucket, etc. **No new API work required.**

---

## Read first

| Doc | Purpose |
|-----|---------|
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT, login, `me` query |
| [`defined-academy-frontend-cursor-agent-uploads-and-fixes.md`](./defined-academy-frontend-cursor-agent-uploads-and-fixes.md) | REST upload patterns (FormData, no Content-Type header) |
| [`defined-academy-frontend-cursor-agent.md`](./defined-academy-frontend-cursor-agent.md) | Academy routes & auth store |

Backend source: `src/domains/discart-item/upload/upload.controller.ts` → `POST /uploads/avatars`

---

## Product goal

Allow logged-in users to:

1. See current profile photo (or initials fallback)
2. Pick / drag-drop a new image
3. Client validates + optionally resizes/crops **before** upload
4. Upload via REST → save URL via GraphQL `updateUser`
5. Remove photo (set `profilePicture` to `null`)

Typical surfaces:

| Surface | Route example |
|---------|----------------|
| Account / Profile settings | `/settings/profile`, `/workspace/settings` |
| Onboarding (optional) | after first login |
| Header avatar menu | quick link to change photo |

---

## Hard constraints

1. **Two-step flow:** REST upload → GraphQL `updateUser` (same as other monorepo apps).
2. **JWT only** on avatar upload — does **NOT** require `DEFINED` app access (any authenticated user).
3. **Do not set `Content-Type`** on `FormData` — browser sets multipart boundary.
4. **Store absolute URL** in `profilePicture` when possible (`https://www.discart.me/uploads/avatars/...`).
5. **Never call GraphQL for file bytes** — no `Upload` scalar / no base64 in mutations.
6. Reuse existing auth store / `me` refetch after success.
7. If monorepo has `packages/shared` or `lib/api`, put reusable upload helpers there; Academy feature imports them.

---

## Backend contract (already deployed)

### Step 1 — Upload file

```
POST {API_BASE}/uploads/avatars
Authorization: Bearer <JWT>
Content-Type: multipart/form-data (set by browser)

Field: file  (single image)
```

| Rule | Value |
|------|--------|
| Max size | **10 MB** |
| MIME types | `image/jpeg`, `image/png`, `image/gif`, `image/webp` |
| Server processing | Sharp → max **1920×1920**, JPEG quality **85** |
| Response | `{ "url": "/uploads/avatars/file-123456789.jpg" }` |

Relative URL must be prefixed with public API base for display and DB storage.

### Step 2 — Save on user record

```graphql
mutation UpdateUser($data: UpdateUserInput!) {
  updateUser(data: $data) {
    id
    profilePicture
    firstName
    lastName
  }
}
```

```json
{
  "data": {
    "profilePicture": "https://www.discart.me/uploads/avatars/file-123456789.jpg"
  }
}
```

Remove avatar:

```json
{ "data": { "profilePicture": null } }
```

### Read current user

```graphql
query Me {
  me {
    id
    email
    firstName
    lastName
    profilePicture
    apps
  }
}
```

Also available on `login` / `register` response → `user.profilePicture`.

---

## Environment

```env
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_API_URL=https://www.discart.me
```

Derive API base (same as Academy uploads doc):

```typescript
export function getApiBase(): string {
  const raw =
    process.env.NEXT_PUBLIC_API_URL ??
    process.env.NEXT_PUBLIC_GRAPHQL_URL?.replace(/\/graphql\/?$/, '') ??
    'http://localhost:3000';
  return raw.replace(/\/$/, '');
}
```

---

## Recommended client-side limits (stricter than server)

Avatars are small UI elements — preprocess on client for faster upload and better UX:

| Setting | Recommended |
|---------|-------------|
| Max input file size | **10 MB** (match server) |
| Output max dimension | **512×512** (or 1024 for retina) |
| Aspect ratio | **1:1** square (center crop) |
| Output format | **JPEG** or **WebP** |
| Output quality | **0.82–0.88** |
| Allowed pick types | `image/jpeg`, `image/png`, `image/webp`, `image/gif` |

Server still re-processes with Sharp — client resize reduces upload time on mobile.

---

## Shared lib — image prep (monorepo)

Create **`packages/shared-media`** or **`src/lib/media/`** (match repo conventions):

### Dependencies (pick one)

| Library | Use when |
|---------|----------|
| **`browser-image-compression`** | Quick win, small bundle, good defaults |
| **Canvas API** (no dep) | Zero dependency, full control for square crop |

Recommended: `browser-image-compression` + optional square crop wrapper.

```bash
# in frontend app or shared package
yarn add browser-image-compression
```

### `prepareAvatarFile.ts`

```typescript
import imageCompression from 'browser-image-compression';

export const AVATAR_UPLOAD = {
  maxInputBytes: 10 * 1024 * 1024,
  maxOutputPx: 512,
  allowedMime: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const,
  outputMime: 'image/jpeg' as const,
  outputQuality: 0.85,
};

export function validateAvatarFile(file: File): string | null {
  if (!AVATAR_UPLOAD.allowedMime.includes(file.type as any)) {
    return 'Please choose a JPEG, PNG, WebP, or GIF image.';
  }
  if (file.size > AVATAR_UPLOAD.maxInputBytes) {
    return 'Image must be 10 MB or smaller.';
  }
  return null;
}

/** Center-crop to square then compress. Returns new File for upload. */
export async function prepareAvatarFile(file: File): Promise<File> {
  const validationError = validateAvatarFile(file);
  if (validationError) throw new Error(validationError);

  const squared = await cropImageToSquare(file, AVATAR_UPLOAD.maxOutputPx);

  const compressed = await imageCompression(squared, {
    maxSizeMB: 1,
    maxWidthOrHeight: AVATAR_UPLOAD.maxOutputPx,
    useWebWorker: true,
    fileType: AVATAR_UPLOAD.outputMime,
    initialQuality: AVATAR_UPLOAD.outputQuality,
  });

  return new File([compressed], 'avatar.jpg', {
    type: AVATAR_UPLOAD.outputMime,
    lastModified: Date.now(),
  });
}

/** Canvas center-crop — no external dependency for crop step. */
async function cropImageToSquare(file: File, size: number): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');

  ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
  bitmap.close();

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to encode image'))),
      'image/jpeg',
      AVATAR_UPLOAD.outputQuality,
    );
  });

  return new File([blob], 'avatar.jpg', { type: 'image/jpeg' });
}
```

---

## Shared lib — API client

### `resolveMediaUrl.ts`

```typescript
import { getApiBase } from './api-base';

/** Turn /uploads/... or absolute URL into display-ready href. */
export function resolveMediaUrl(url?: string | null): string | null {
  if (!url?.trim()) return null;
  const value = url.trim();
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return `${getApiBase()}${value}`;
  return `${getApiBase()}/${value.replace(/^\/+/, '')}`;
}
```

### `uploadUserAvatar.ts`

```typescript
import { getApiBase } from './api-base';
import { prepareAvatarFile } from './prepareAvatarFile';

export type UploadAvatarResult = {
  /** Absolute URL ready for updateUser.profilePicture */
  absoluteUrl: string;
  /** Relative path from API, e.g. /uploads/avatars/file-xxx.jpg */
  relativeUrl: string;
};

export async function uploadUserAvatar(
  file: File,
  token: string,
): Promise<UploadAvatarResult> {
  const prepared = await prepareAvatarFile(file);
  const form = new FormData();
  form.append('file', prepared);

  const res = await fetch(`${getApiBase()}/uploads/avatars`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      // Do NOT set Content-Type
    },
    body: form,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    if (res.status === 401) throw new Error('Session expired. Please sign in again.');
    if (res.status === 403) throw new Error('Not allowed to upload.');
    if (res.status === 400) throw new Error(text || 'Invalid image file.');
    throw new Error(`Upload failed (${res.status})`);
  }

  const json = (await res.json()) as { url?: string };
  if (!json.url) throw new Error('Upload response missing url');

  const relativeUrl = json.url.startsWith('/') ? json.url : `/${json.url}`;
  const absoluteUrl = `${getApiBase()}${relativeUrl}`;

  return { relativeUrl, absoluteUrl };
}
```

### GraphQL save helper

```typescript
import { gql } from '@apollo/client'; // or your fetch wrapper

const UPDATE_USER = gql`
  mutation UpdateUser($data: UpdateUserInput!) {
    updateUser(data: $data) {
      id
      profilePicture
      firstName
      lastName
    }
  }
`;

export async function saveUserProfilePicture(
  client: ApolloClient<unknown>,
  profilePicture: string | null,
) {
  const { data } = await client.mutate({
    mutation: UPDATE_USER,
    variables: { data: { profilePicture } },
  });
  return data?.updateUser;
}
```

---

## UI component — `ProfileAvatarUpload.tsx`

Behavior:

1. Shows current avatar (from `me.profilePicture`) or initials
2. Hidden `<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" />`
3. Optional drag-drop zone
4. On select → local preview (object URL) → `prepareAvatarFile` → upload → `updateUser` → refetch `me`
5. Loading spinner on avatar ring during upload
6. Toast on success / inline error on failure
7. **Remove photo** button → confirm → `updateUser({ profilePicture: null })`

```tsx
'use client';

import { useRef, useState } from 'react';
import { resolveMediaUrl } from '@/lib/media/resolveMediaUrl';
import { uploadUserAvatar } from '@/lib/media/uploadUserAvatar';
import { validateAvatarFile } from '@/lib/media/prepareAvatarFile';

type Props = {
  token: string;
  profilePicture?: string | null;
  displayName?: string | null;
  onUpdated: (profilePicture: string | null) => void;
  onSave: (profilePicture: string | null) => Promise<void>;
  size?: number;
};

export function ProfileAvatarUpload({
  token,
  profilePicture,
  displayName,
  onUpdated,
  onSave,
  size = 96,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const src = preview ?? resolveMediaUrl(profilePicture);
  const initials = (displayName ?? '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  async function handleFile(file: File) {
    setError(null);
    const validationError = validateAvatarFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setBusy(true);

    try {
      const { absoluteUrl } = await uploadUserAvatar(file, token);
      await onSave(absoluteUrl);
      onUpdated(absoluteUrl);
    } catch (e) {
      setPreview(null);
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setBusy(false);
      URL.revokeObjectURL(objectUrl);
    }
  }

  async function handleRemove() {
    if (!confirm('Remove profile photo?')) return;
    setBusy(true);
    setError(null);
    try {
      await onSave(null);
      setPreview(null);
      onUpdated(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not remove photo');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        className="relative rounded-full overflow-hidden ring-2 ring-offset-2 ring-slate-200"
        style={{ width: size, height: size }}
        aria-label="Change profile photo"
      >
        {src ? (
          <img src={src} alt="" className="w-full h-full object-cover" />
        ) : (
          <span className="flex w-full h-full items-center justify-center bg-slate-200 text-slate-600 font-semibold">
            {initials}
          </span>
        )}
        {busy && (
          <span className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs">
            …
          </span>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = '';
        }}
      />

      <div className="flex gap-2 text-sm">
        <button type="button" disabled={busy} onClick={() => inputRef.current?.click()}>
          Change photo
        </button>
        {profilePicture && (
          <button type="button" disabled={busy} onClick={() => void handleRemove()}>
            Remove
          </button>
        )}
      </div>

      <p className="text-xs text-slate-500 text-center max-w-xs">
        JPEG, PNG, WebP or GIF. Max 10 MB. Square crop applied automatically.
      </p>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
```

Wire `onSave` to GraphQL `updateUser` and auth store refresh.

---

## Settings page integration

```tsx
// features/account/ProfileSettingsPage.tsx
export function ProfileSettingsPage() {
  const { token, user, setUser, refetchMe } = useAuth(); // match existing store

  return (
    <ProfileAvatarUpload
      token={token!}
      profilePicture={user?.profilePicture}
      displayName={[user?.firstName, user?.lastName].filter(Boolean).join(' ')}
      onUpdated={(url) => setUser({ ...user!, profilePicture: url })}
      onSave={async (profilePicture) => {
        await apolloClient.mutate({
          mutation: UPDATE_USER,
          variables: { data: { profilePicture } },
        });
        await refetchMe();
      }}
    />
    // ... firstName, lastName fields ...
  );
}
```

After upload, update:

- Auth context / Zustand / Redux `user.profilePicture`
- Header avatar component
- Any `me`-cached queries (`cache.evict` or refetch)

---

## Display avatar elsewhere

Single helper everywhere:

```tsx
function UserAvatar({ user, size = 32 }: { user: { profilePicture?: string | null; firstName?: string; lastName?: string }; size?: number }) {
  const src = resolveMediaUrl(user.profilePicture);
  // ... same initials fallback pattern
}
```

Optional cache-bust after update:

```typescript
`${src}?v=${Date.now()}` // only right after upload if CDN/browser caches aggressively
```

---

## Error handling

| Status | User message | Action |
|--------|--------------|--------|
| 401 | Session expired | Redirect to login |
| 400 | Invalid file type / too large | Show validation hint |
| 403 | Not allowed | Rare for avatars — show generic error |
| Network / CORS | Could not reach server | Check `NEXT_PUBLIC_API_URL`, nginx `/uploads/` CORS |

**CORS:** Avatar endpoint is `/uploads/avatars` (same as Discart). Production nginx on `www.discart.me` already allows this path. Academy Vercel origin must be in nginx whitelist (same as `/graphql`).

---

## Suggested file structure

```
packages/shared-media/          # monorepo shared (preferred)
  src/
    api-base.ts
    resolveMediaUrl.ts
    prepareAvatarFile.ts
    uploadUserAvatar.ts
    index.ts

# OR app-local:
src/lib/media/
  ...

src/features/account/
  components/ProfileAvatarUpload.tsx
  pages/ProfileSettingsPage.tsx
  hooks/useUpdateProfile.ts
```

---

## Flow diagram

```
User picks image
       ↓
validateAvatarFile (type, 10MB)
       ↓
prepareAvatarFile (square crop + compress → ~512px JPEG)
       ↓
POST /uploads/avatars  (FormData, JWT)
       ↓
{ url: "/uploads/avatars/file-xxx.jpg" }
       ↓
resolveMediaUrl → absolute URL
       ↓
mutation updateUser({ profilePicture: absoluteUrl })
       ↓
refetch me + update auth store + UI
```

---

## Cursor agent prompt (copy-paste)

```
Implement user profile avatar upload for RE-Quest Academy following
boxhub-nest-api/docs/defined-academy-frontend-cursor-agent-user-avatar-upload.md

Backend is ready — do NOT add new API endpoints.

Implement:
1. Shared lib: validateAvatarFile, prepareAvatarFile (square crop + browser-image-compression),
   resolveMediaUrl, uploadUserAvatar
2. ProfileAvatarUpload component (preview, change, remove, loading, errors)
3. Wire into profile/settings page with updateUser GraphQL mutation + me refetch
4. Use UserAvatar helper with resolveMediaUrl in header/nav

Rules:
- POST {NEXT_PUBLIC_API_URL}/uploads/avatars with FormData field "file" + Bearer JWT
- Then updateUser({ profilePicture: absoluteUrl })
- Do NOT set Content-Type on FormData
- Client limits: 10MB input, square 512px output JPEG ~85% quality
- JWT only — no DEFINED app required for user avatar
- Reuse existing auth store patterns; match Academy/Defined UI tokens

Optional: put shared-media in monorepo packages/ if structure exists.

Deliver: working settings upload + header shows new photo after save.
Test: jpeg/png upload, oversize rejection, remove photo, 401 handling.
```

---

## Test checklist

- [ ] Upload JPEG → photo appears in settings + header after save
- [ ] Upload PNG/WebP → works (server converts to JPEG)
- [ ] File > 10 MB → blocked client-side with clear message
- [ ] Non-image file → blocked client-side
- [ ] Remove photo → initials fallback, `profilePicture` null in `me`
- [ ] Logged out → upload not available / 401 → login redirect
- [ ] Production: upload from `request-academy.vercel.app` succeeds (CORS on `/uploads/avatars`)
- [ ] Mobile: pick from camera roll works
- [ ] Slow network: loading state on avatar, no double-submit

---

## curl (manual backend test)

```bash
curl -X POST https://www.discart.me/uploads/avatars \
  -H "Authorization: Bearer YOUR_JWT" \
  -F "file=@./photo.jpg"
```

Expected: `{ "url": "/uploads/avatars/file-....jpg" }`

Then GraphQL:

```graphql
mutation { updateUser(data: { profilePicture: "https://www.discart.me/uploads/avatars/file-....jpg" }) { id profilePicture } }
```

---

## Difference vs Academy admin uploads

| | User avatar | Academy cover/logo |
|--|-------------|-------------------|
| Endpoint | `POST /uploads/avatars` | `POST /academy/upload/...` |
| Auth | JWT only | JWT + **DEFINED** app |
| DB update | Manual `updateUser` | Server auto-updates course/academy |
| Field name | `file` | `file` + `academyId` (+ `courseId`) |
| Max size | 10 MB | 8–12 MB |

Do not confuse the two flows in the frontend API layer.
