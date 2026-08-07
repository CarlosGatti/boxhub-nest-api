import { Injectable, NotFoundException } from '@nestjs/common';
import { SocialMediaType } from '@prisma/client';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { InstagramPublicFeedDto } from '../dto/instagram-public-response.dto';
import { buildInstagramProfileUrl } from '../instagram.constants';
import { isRenderableInstagramMediaType } from '../utils/instagram-media-type.util';

type FeedItemRow = {
  id: string;
  mediaType: SocialMediaType;
  mediaUrl: string;
  thumbnailUrl: string | null;
  permalink: string | null;
  caption: string | null;
  publishedAt: Date | null;
  sortOrder: number;
};

function groupKey(row: FeedItemRow): string {
  const permalink = row.permalink?.trim();
  if (permalink) return `p:${permalink.replace(/\/+$/, '').toLowerCase()}`;
  return `id:${row.id}`;
}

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

    const renderable = (feed.items as FeedItemRow[]).filter((row) =>
      isRenderableInstagramMediaType(row.mediaType),
    );

    // Group carousel slides that share the same Instagram post URL.
    const groups = new Map<string, FeedItemRow[]>();
    const order: string[] = [];
    for (const row of renderable) {
      const key = groupKey(row);
      if (!groups.has(key)) {
        groups.set(key, []);
        order.push(key);
      }
      groups.get(key)!.push(row);
    }

    const items = order.slice(0, limit).map((key) => {
      const rows = groups.get(key)!;
      const primary = rows[0];
      const isCarousel = rows.length > 1 || primary.mediaType === SocialMediaType.CAROUSEL;

      return {
        id: primary.id,
        type: isCarousel ? SocialMediaType.CAROUSEL : primary.mediaType,
        mediaUrl: primary.mediaUrl,
        thumbnailUrl: primary.thumbnailUrl ?? primary.mediaUrl,
        permalink: primary.permalink,
        caption: primary.caption,
        publishedAt: primary.publishedAt?.toISOString() ?? null,
        slides: rows.map((row) => ({
          id: row.id,
          mediaUrl: row.mediaUrl,
          thumbnailUrl: row.thumbnailUrl ?? row.mediaUrl,
          isVideo: row.mediaType === SocialMediaType.VIDEO,
        })),
      };
    });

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
