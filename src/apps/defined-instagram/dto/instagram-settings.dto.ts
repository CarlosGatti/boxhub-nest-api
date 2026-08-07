import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';
import { SocialMediaType } from '@prisma/client';
import {
  INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS,
} from '../instagram.constants';
import { InstagramFeedItemDto } from './instagram-feed-item.dto';

export class UpdateInstagramSettingsDto {
  @IsOptional()
  @IsBoolean()
  homepageEnabled?: boolean;

  @IsOptional()
  @IsInt()
  @IsIn([...INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS])
  homepageLimit?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  username?: string | null;

  @IsOptional()
  @IsUrl({ require_protocol: true })
  profileUrl?: string | null;
}

export class InstagramFeedStatusDto {
  configured: boolean;
  homepageEnabled: boolean;
  homepageLimit: number;
  username?: string | null;
  profileUrl?: string | null;
  items: InstagramFeedItemDto[];
}
