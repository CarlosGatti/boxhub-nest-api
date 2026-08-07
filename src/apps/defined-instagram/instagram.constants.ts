export const INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS = [6, 9] as const;

export type InstagramHomepageLimit =
  (typeof INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS)[number];

/** Max tiles an org can curate in the backoffice (homepage shows `homepageLimit`). */
export const INSTAGRAM_MAX_CURATED_ITEMS = 20;

export function buildInstagramProfileUrl(username?: string | null): string | null {
  if (!username?.trim()) {
    return null;
  }
  return `https://www.instagram.com/${username.trim().replace(/^@/, '')}/`;
}
