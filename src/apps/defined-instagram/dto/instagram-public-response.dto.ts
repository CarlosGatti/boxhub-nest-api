import { SocialMediaType } from '@prisma/client';

export class InstagramPublicMediaItemDto {
  id: string;
  type: SocialMediaType;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  permalink?: string | null;
  caption?: string | null;
  publishedAt?: string | null;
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
