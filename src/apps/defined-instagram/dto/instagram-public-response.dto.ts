import { SocialMediaType } from '@prisma/client';

export class InstagramPublicSlideDto {
  id: string;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  isVideo?: boolean;
}

export class InstagramPublicMediaItemDto {
  id: string;
  type: SocialMediaType;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  permalink?: string | null;
  caption?: string | null;
  publishedAt?: string | null;
  /** Extra slides when this post is a carousel (same Instagram permalink). */
  slides?: InstagramPublicSlideDto[];
}

export class InstagramPublicAccountDto {
  username?: string | null;
  permalink?: string | null;
}

export class InstagramPublicFeedDto {
  enabled: boolean;
  account?: InstagramPublicAccountDto;
  items: InstagramPublicMediaItemDto[];
}
