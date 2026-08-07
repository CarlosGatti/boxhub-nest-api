import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
} from 'class-validator';
import { SocialMediaType } from '@prisma/client';

export class InstagramFeedItemDto {
  id: string;
  sortOrder: number;
  mediaType: SocialMediaType;
  mediaUrl: string;
  thumbnailUrl?: string | null;
  permalink?: string | null;
  caption?: string | null;
  publishedAt?: string | null;
}

export class CreateInstagramFeedItemDto {
  @IsEnum(SocialMediaType)
  mediaType: SocialMediaType;

  @IsUrl({ require_protocol: true, require_tld: false })
  mediaUrl: string;

  @IsOptional()
  @IsUrl({ require_protocol: true, require_tld: false })
  thumbnailUrl?: string | null;

  @IsOptional()
  @IsUrl({ require_protocol: true, require_tld: false })
  permalink?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(2200)
  caption?: string | null;

  @IsOptional()
  @IsDateString()
  publishedAt?: string | null;
}

export class UpdateInstagramFeedItemDto {
  @IsOptional()
  @IsEnum(SocialMediaType)
  mediaType?: SocialMediaType;

  @IsOptional()
  @IsUrl({ require_protocol: true, require_tld: false })
  mediaUrl?: string;

  @IsOptional()
  @IsUrl({ require_protocol: true, require_tld: false })
  thumbnailUrl?: string | null;

  @IsOptional()
  @IsUrl({ require_protocol: true, require_tld: false })
  permalink?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(2200)
  caption?: string | null;

  @IsOptional()
  @IsDateString()
  publishedAt?: string | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class ReorderInstagramFeedItemsDto {
  @IsString({ each: true })
  itemIds: string[];
}
