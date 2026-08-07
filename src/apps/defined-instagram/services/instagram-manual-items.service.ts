import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service';
import {
  CreateInstagramFeedItemDto,
  InstagramFeedItemDto,
  ReorderInstagramFeedItemsDto,
  UpdateInstagramFeedItemDto,
} from '../dto/instagram-feed-item.dto';
import { INSTAGRAM_MAX_CURATED_ITEMS } from '../instagram.constants';
import { InstagramFeedService } from './instagram-feed.service';

@Injectable()
export class InstagramManualItemsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly feedService: InstagramFeedService,
  ) {}

  async createItem(
    userId: number,
    organizationId: number,
    input: CreateInstagramFeedItemDto,
  ): Promise<InstagramFeedItemDto> {
    await this.feedService.assertFeedManager(userId, organizationId);
    const feed = await this.feedService.ensureFeed(organizationId);

    const itemCount = await this.prisma.definedOrganizationInstagramItem.count({
      where: { feedId: feed.id },
    });

    if (itemCount >= INSTAGRAM_MAX_CURATED_ITEMS) {
      throw new BadRequestException(
        `Maximum of ${INSTAGRAM_MAX_CURATED_ITEMS} curated items reached`,
      );
    }

    const maxSort = await this.prisma.definedOrganizationInstagramItem.aggregate({
      where: { feedId: feed.id },
      _max: { sortOrder: true },
    });

    const created = await this.prisma.definedOrganizationInstagramItem.create({
      data: {
        feedId: feed.id,
        sortOrder: (maxSort._max.sortOrder ?? -1) + 1,
        mediaType: input.mediaType,
        mediaUrl: input.mediaUrl,
        thumbnailUrl: input.thumbnailUrl ?? null,
        permalink: input.permalink ?? null,
        caption: input.caption ?? null,
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      },
    });

    return this.feedService.toItemDto(created);
  }

  async updateItem(
    userId: number,
    organizationId: number,
    itemId: string,
    input: UpdateInstagramFeedItemDto,
  ): Promise<InstagramFeedItemDto> {
    await this.feedService.assertFeedManager(userId, organizationId);
    const feed = await this.feedService.getFeedForOrganization(organizationId);
    const existing = await this.findItemInFeed(feed.id, itemId);

    const updated = await this.prisma.definedOrganizationInstagramItem.update({
      where: { id: existing.id },
      data: {
        ...(input.mediaType !== undefined ? { mediaType: input.mediaType } : {}),
        ...(input.mediaUrl !== undefined ? { mediaUrl: input.mediaUrl } : {}),
        ...(input.thumbnailUrl !== undefined
          ? { thumbnailUrl: input.thumbnailUrl }
          : {}),
        ...(input.permalink !== undefined ? { permalink: input.permalink } : {}),
        ...(input.caption !== undefined ? { caption: input.caption } : {}),
        ...(input.publishedAt !== undefined
          ? {
              publishedAt: input.publishedAt
                ? new Date(input.publishedAt)
                : null,
            }
          : {}),
        ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
      },
    });

    return this.feedService.toItemDto(updated);
  }

  async deleteItem(
    userId: number,
    organizationId: number,
    itemId: string,
  ): Promise<{ deleted: true }> {
    await this.feedService.assertFeedManager(userId, organizationId);
    const feed = await this.feedService.getFeedForOrganization(organizationId);
    const existing = await this.findItemInFeed(feed.id, itemId);

    await this.prisma.definedOrganizationInstagramItem.delete({
      where: { id: existing.id },
    });

    return { deleted: true };
  }

  async reorderItems(
    userId: number,
    organizationId: number,
    input: ReorderInstagramFeedItemsDto,
  ): Promise<InstagramFeedItemDto[]> {
    await this.feedService.assertFeedManager(userId, organizationId);
    const feed = await this.feedService.getFeedForOrganization(organizationId);

    const existingIds = new Set(feed.items.map((item) => item.id));
    if (input.itemIds.length !== feed.items.length) {
      throw new BadRequestException(
        'itemIds must include every curated item exactly once',
      );
    }

    for (const id of input.itemIds) {
      if (!existingIds.has(id)) {
        throw new BadRequestException(`Unknown item id: ${id}`);
      }
    }

    await this.prisma.$transaction(
      input.itemIds.map((id, index) =>
        this.prisma.definedOrganizationInstagramItem.update({
          where: { id },
          data: { sortOrder: index },
        }),
      ),
    );

    const refreshed = await this.feedService.getFeedForOrganization(organizationId);
    return refreshed.items.map((item) => this.feedService.toItemDto(item));
  }

  private async findItemInFeed(feedId: string, itemId: string) {
    const item = await this.prisma.definedOrganizationInstagramItem.findFirst({
      where: { id: itemId, feedId },
    });

    if (!item) {
      throw new NotFoundException(`Instagram item ${itemId} not found`);
    }

    return item;
  }
}
