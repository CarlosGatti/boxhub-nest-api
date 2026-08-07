import { SocialMediaType } from '@prisma/client';

export function normalizeInstagramMediaType(
  providerValue: string | undefined | null,
): SocialMediaType {
  const normalized = providerValue?.trim().toUpperCase();

  switch (normalized) {
    case 'VIDEO':
    case 'REEL':
      return SocialMediaType.VIDEO;
    case 'CAROUSEL_ALBUM':
    case 'CAROUSEL':
      return SocialMediaType.CAROUSEL;
    case 'IMAGE':
    default:
      return SocialMediaType.IMAGE;
  }
}

export function isRenderableInstagramMediaType(type: SocialMediaType): boolean {
  return (
    type === SocialMediaType.IMAGE ||
    type === SocialMediaType.VIDEO ||
    type === SocialMediaType.CAROUSEL
  );
}
