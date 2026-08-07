import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { InstagramPublicFeedDto } from '../dto/instagram-public-response.dto';
import { buildInstagramProfileUrl } from '../instagram.constants';
import { isRenderableInstagramMediaType } from '../utils/instagram-media-type.util';

@Injectable()
export class InstagramPublicService {
  constructor(private readonly prisma: PrismaService) {}

  async getPublicFeedByOrganizationSlug(
    organizationSlug: string,
  ): Promise<InstagramPublicFeedDto> {
    const empty: InstagramPublicFeedDto = { enabled: false, items: [] };

    const organization = await this.prisma.definedOrganization.findFirst({
      where: { slug: organizationSlug.trim(), active: true },
      include: {
        instagramFeed: {
          include: {
            items: { orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
          },
        },
      },
    });

    const feed = organization?.instagramFeed;
    if (!feed?.homepageEnabled || !feed.username) {
      return empty;
    }

    const limit = feed.homepageLimit === 9 ? 9 : 6;

    const items = feed.items
      .filter((row) => isRenderableInstagramMediaType(row.mediaType))
      .slice(0, limit)
      .map((row) => ({
        id: row.id,
        type: row.mediaType,
        mediaUrl: row.mediaUrl,
        thumbnailUrl: row.thumbnailUrl ?? row.mediaUrl,
        permalink: row.permalink,
        caption: row.caption,
        publishedAt: row.publishedAt?.toISOString() ?? null,
      }));

    if (items.length === 0) {
      return empty;
    }

    return {
      enabled: true,
      account: {
        username: feed.username,
        permalink:
          feed.profileUrl ?? buildInstagramProfileUrl(feed.username),
      },
      items,
    };
  }

  async resolveOrganizationSlugById(organizationId: number): Promise<string> {
    const organization = await this.prisma.definedOrganization.findUnique({
      where: { id: organizationId },
      select: { slug: true, active: true },
    });

    if (!organization?.active) {
      throw new NotFoundException(`Organization ${organizationId} not found`);
    }

    return organization.slug;
  }
}
