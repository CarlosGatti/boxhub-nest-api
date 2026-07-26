/** Resolve RE-Quest public agent avatar paths to displayable URLs. */

export function getPublicMediaBaseUrl(): string | null {
  const explicit = process.env.REQUEST_PUBLIC_MEDIA_BASE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, '');
  return null;
}

function readUrlFromCandidate(candidate: unknown): string | null {
  if (typeof candidate === 'string' && candidate.trim()) {
    return candidate.trim();
  }
  if (candidate && typeof candidate === 'object' && 'url' in candidate) {
    const url = (candidate as { url?: unknown }).url;
    if (typeof url === 'string' && url.trim()) return url.trim();
  }
  return null;
}

/** Raw path or absolute URL from the public API payload. */
export function pickAvatarPath(raw: Record<string, unknown>): string | null {
  const candidates = [
    raw.avatar,
    raw.avatarUrl,
    raw.profilePicture,
    raw.photoUrl,
    (raw as { user?: { avatar?: unknown; profilePicture?: unknown } }).user
      ?.avatar,
    (raw as { user?: { profilePicture?: unknown } }).user?.profilePicture,
  ];
  for (const candidate of candidates) {
    const value = readUrlFromCandidate(candidate);
    if (value) return value;
  }
  return null;
}

export function resolveAvatarUrl(
  pathOrUrl: string | null | undefined,
  baseUrl = getPublicMediaBaseUrl(),
): string | null {
  if (!pathOrUrl?.trim()) return null;
  const value = pathOrUrl.trim();
  if (/^https?:\/\//i.test(value)) return value;
  if (!baseUrl) return null;
  const path = value.replace(/^\/+/, '');
  return `${baseUrl.replace(/\/$/, '')}/${path}`;
}

export function resolveAvatarFromRaw(raw: Record<string, unknown>): {
  avatarPath: string | null;
  avatarUrl: string | null;
} {
  const avatarPath = pickAvatarPath(raw);
  const avatarUrl = resolveAvatarUrl(avatarPath);
  return { avatarPath, avatarUrl };
}

export function extractAvatarFromNormalizedPayload(
  payload: unknown,
): { avatarPath: string | null; avatarUrl: string | null } {
  if (!payload || typeof payload !== 'object') {
    return { avatarPath: null, avatarUrl: null };
  }
  const record = payload as Record<string, unknown>;
  const avatarPath =
    typeof record.avatarPath === 'string' ? record.avatarPath : null;
  const storedUrl =
    typeof record.avatarUrl === 'string' ? record.avatarUrl : null;
  if (storedUrl && /^https?:\/\//i.test(storedUrl)) {
    return { avatarPath, avatarUrl: storedUrl };
  }
  return {
    avatarPath,
    avatarUrl: resolveAvatarUrl(avatarPath) ?? storedUrl,
  };
}
