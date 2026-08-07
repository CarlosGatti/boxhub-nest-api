import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { DefinedOrganizationService } from '../../defined-organization/defined-organization.service';
import { UpdateInstagramSettingsDto, InstagramFeedStatusDto } from '../dto/instagram-settings.dto';
import { InstagramFeedItemDto } from '../dto/instagram-feed-item.dto';
import {
  INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS,
  buildInstagramProfileUrl,
} from '../instagram.constants';

@Injectable()
export class InstagramFeedService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  async assertFeedManager(userId: number, organizationId: number) {
    return this.organizationService.assertAdminOrOwner(userId, organizationId);
  }

  async getFeedStatus(
    userId: number,
    organizationId: number,
  ): Promise<InstagramFeedStatusDto> {
    await this.assertFeedManager(userId, organizationId);

    const feed = await this.prisma.definedOrganizationInstagramFeed.findUnique({
      where: { organizationId },
      include: {
        items: { orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
      },
    });

    if (!feed) {
      return {
        configured: false,
        homepageEnabled: false,
        homepageLimit: 6,
        items: [],
      };
    }

    return this.toStatusDto(feed);
  }

  async ensureFeed(organizationId: number) {
    return this.prisma.definedOrganizationInstagramFeed.upsert({
      where: { organizationId },
      create: { organizationId },
      update: {},
    });
  }

  async updateSettings(
    userId: number,
    organizationId: number,
    input: UpdateInstagramSettingsDto,
  ) {
    await this.assertFeedManager(userId, organizationId);

    if (
      input.homepageLimit != null &&
      !INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS.includes(
        input.homepageLimit as (typeof INSTAGRAM_HOMEPAGE_LIMIT_OPTIONS)[number],
      )
    ) {
      throw new BadRequestException('homepageLimit must be 6 or 9');
    }

    const profileUrl =
      input.profileUrl !== undefined
        ? input.profileUrl
        : input.username !== undefined
          ? buildInstagramProfileUrl(input.username)
          : undefined;

    const data: Prisma.DefinedOrganizationInstagramFeedUpdateInput = {};
    if (input.homepageEnabled !== undefined) {
      data.homepageEnabled = input.homepageEnabled;
    }
    if (input.homepageLimit !== undefined) {
      data.homepageLimit = input.homepageLimit;
    }
    if (input.username !== undefined) {
      data.username = input.username?.trim() || null;
    }
    if (profileUrl !== undefined) {
      data.profileUrl = profileUrl;
    }

    const feed = await this.prisma.definedOrganizationInstagramFeed.upsert({
      where: { organizationId },
      create: {
        organizationId,
        homepageEnabled: input.homepageEnabled ?? false,
        homepageLimit: input.homepageLimit ?? 6,
        username: input.username?.trim() || null,
        profileUrl: profileUrl ?? null,
      },
      update: data,
      include: {
        items: { orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
      },
    });

    return this.toStatusDto(feed);
  }

  async getFeedForOrganization(organizationId: number) {
    const feed = await this.prisma.definedOrganizationInstagramFeed.findUnique({
      where: { organizationId },
      include: {
        items: { orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
      },
    });

    if (!feed) {
      throw new NotFoundException(
        `Instagram feed not found for organization ${organizationId}`,
      );
    }

    return feed;
  }

  toItemDto(item: {
    id: string;
    sortOrder: number;
    mediaType: InstagramFeedItemDto['mediaType'];
    mediaUrl: string;
    thumbnailUrl: string | null;
    permalink: string | null;
    caption: string | null;
    publishedAt: Date | null;
  }): InstagramFeedItemDto {
    return {
      id: item.id,
      sortOrder: item.sortOrder,
      mediaType: item.mediaType,
      mediaUrl: item.mediaUrl,
      thumbnailUrl: item.thumbnailUrl,
      permalink: item.permalink,
      caption: item.caption,
      publishedAt: item.publishedAt?.toISOString() ?? null,
    };
  }

  private toStatusDto(feed: {
    homepageEnabled: boolean;
    homepageLimit: number;
    username: string | null;
    profileUrl: string | null;
    items: Array<{
      id: string;
      sortOrder: number;
      mediaType: InstagramFeedItemDto['mediaType'];
      mediaUrl: string;
      thumbnailUrl: string | null;
      permalink: string | null;
      caption: string | null;
      publishedAt: Date | null;
    }>;
  }): InstagramFeedStatusDto {
    return {
      configured: true,
      homepageEnabled: feed.homepageEnabled,
      homepageLimit: feed.homepageLimit,
      username: feed.username,
      profileUrl: feed.profileUrl,
      items: feed.items.map((item) => this.toItemDto(item)),
    };
  }
}
