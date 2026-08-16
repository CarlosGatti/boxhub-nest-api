import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DefinedOrganizationGalleryPostStatus,
  Prisma,
} from '@prisma/client';
import { deleteUploadByUrl } from '../../../core/utils/upload-delete.util';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { findUsStateByCode } from '../constants/us-states';
import { buildLocationLabel } from '../utils/location-label.util';
import { parsePagination, paginatedResponse } from '../utils/pagination.util';
import { OrgSiteContextService } from './org-site-context.service';

const MAX_MEDIA_PER_POST = 20;

type CreatePostInput = {
  title: string;
  caption?: string;
  event_date?: string;
  venue?: string;
  city?: string;
  state_code?: string;
  tag_slugs?: string[];
  status?: 'draft' | 'published';
};

type UpdatePostInput = Partial<CreatePostInput> & {
  sort_order?: number;
};

@Injectable()
export class GalleryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly context: OrgSiteContextService,
  ) {}

  async listPostsAdmin(
    userId: number,
    orgSlug: string,
    query: { page?: string; per_page?: string; status?: string },
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const { page, perPage, skip } = parsePagination({
      ...query,
      defaultPerPage: 20,
      maxPerPage: 100,
    });

    const where: Prisma.DefinedOrganizationGalleryPostWhereInput = {
      organizationId: org.id,
    };
    if (query.status) {
      where.status = this.parseStatus(query.status);
    }

    const [rows, total] = await Promise.all([
      this.prisma.definedOrganizationGalleryPost.findMany({
        where,
        include: {
          coverMedia: true,
          tags: { include: { tag: true } },
          media: { select: { id: true } },
        },
        orderBy: [{ sortOrder: 'desc' }, { updatedAt: 'desc' }],
        skip,
        take: perPage,
      }),
      this.prisma.definedOrganizationGalleryPost.count({ where }),
    ]);

    return paginatedResponse(
      rows.map((row) => this.toAdminListItem(row)),
      total,
      page,
      perPage,
    );
  }

  async getPostAdmin(userId: number, orgSlug: string, postId: string) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const post = await this.findPostWithRelations(org.id, postId);
    return this.toAdminDetail(post);
  }

  async createPost(userId: number, orgSlug: string, input: CreatePostInput) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const title = input.title?.trim();
    if (!title) throw new BadRequestException('title is required');

    const location = this.resolveLocation(input);
    const status = this.parseStatus(input.status ?? 'draft');

    const post = await this.prisma.definedOrganizationGalleryPost.create({
      data: {
        organizationId: org.id,
        title,
        caption: input.caption?.trim() || null,
        eventDate: input.event_date ? new Date(input.event_date) : null,
        venue: location.venue,
        city: location.city,
        stateCode: location.stateCode,
        stateName: location.stateName,
        locationLabel: location.locationLabel,
        status,
        publishedAt: status === DefinedOrganizationGalleryPostStatus.PUBLISHED ? new Date() : null,
        createdByUserId: userId,
        tags: input.tag_slugs?.length
          ? {
              create: (await this.resolveTagIds(org.id, input.tag_slugs)).map(
                (galleryTagId) => ({
                  tag: { connect: { id: galleryTagId } },
                }),
              ),
            }
          : undefined,
      },
      include: this.adminInclude(),
    });

    return this.toAdminDetail(post);
  }

  async updatePost(
    userId: number,
    orgSlug: string,
    postId: string,
    input: UpdatePostInput,
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const existing = await this.findPostBasic(org.id, postId);

    const data: Prisma.DefinedOrganizationGalleryPostUpdateInput = {};

    if (input.title !== undefined) {
      const title = input.title.trim();
      if (!title) throw new BadRequestException('title cannot be empty');
      data.title = title;
    }
    if (input.caption !== undefined) data.caption = input.caption?.trim() || null;
    if (input.event_date !== undefined) {
      data.eventDate = input.event_date ? new Date(input.event_date) : null;
    }
    if (
      input.venue !== undefined ||
      input.city !== undefined ||
      input.state_code !== undefined
    ) {
      const location = this.resolveLocation({
        venue: input.venue ?? existing.venue ?? undefined,
        city: input.city ?? existing.city ?? undefined,
        state_code: input.state_code ?? existing.stateCode ?? undefined,
      });
      data.venue = location.venue;
      data.city = location.city;
      data.stateCode = location.stateCode;
      data.stateName = location.stateName;
      data.locationLabel = location.locationLabel;
    }
    if (input.sort_order !== undefined) data.sortOrder = input.sort_order;

    if (input.status !== undefined) {
      const status = this.parseStatus(input.status);
      data.status = status;
      if (status === DefinedOrganizationGalleryPostStatus.PUBLISHED) {
        const mediaCount = await this.prisma.definedOrganizationGalleryMedia.count({
          where: { galleryPostId: postId },
        });
        if (mediaCount < 1) {
          throw new BadRequestException('Published posts require at least one image');
        }
        data.publishedAt = existing.publishedAt ?? new Date();
      } else {
        data.publishedAt = null;
      }
    }

    if (input.tag_slugs !== undefined) {
      await this.prisma.definedOrganizationGalleryPostTag.deleteMany({
        where: { galleryPostId: postId },
      });
      if (input.tag_slugs.length) {
        const tagIds = await this.resolveTagIds(org.id, input.tag_slugs);
        await this.prisma.definedOrganizationGalleryPostTag.createMany({
          data: tagIds.map((galleryTagId) => ({
            galleryPostId: postId,
            galleryTagId,
          })),
        });
      }
    }

    const post = await this.prisma.definedOrganizationGalleryPost.update({
      where: { id: postId },
      data,
      include: this.adminInclude(),
    });

    return this.toAdminDetail(post);
  }

  async deletePost(userId: number, orgSlug: string, postId: string) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    await this.findPostBasic(org.id, postId);
    await this.prisma.definedOrganizationGalleryPost.delete({ where: { id: postId } });
    return { ok: true };
  }

  async reorderMedia(
    userId: number,
    orgSlug: string,
    postId: string,
    mediaIds: string[],
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    await this.findPostBasic(org.id, postId);

    const media = await this.prisma.definedOrganizationGalleryMedia.findMany({
      where: { galleryPostId: postId, organizationId: org.id },
    });
    if (mediaIds.length !== media.length) {
      throw new BadRequestException('media_ids must include all media for this post');
    }
    const known = new Set(media.map((m) => m.id));
    for (const id of mediaIds) {
      if (!known.has(id)) {
        throw new BadRequestException(`Unknown media id: ${id}`);
      }
    }

    await this.prisma.$transaction(async (tx) => {
      for (let i = 0; i < mediaIds.length; i++) {
        await tx.definedOrganizationGalleryMedia.update({
          where: { id: mediaIds[i] },
          data: { position: 1000 + i },
        });
      }
      for (let i = 0; i < mediaIds.length; i++) {
        await tx.definedOrganizationGalleryMedia.update({
          where: { id: mediaIds[i] },
          data: { position: i },
        });
      }
      await tx.definedOrganizationGalleryPost.update({
        where: { id: postId },
        data: { coverMediaId: mediaIds[0] },
      });
    });

    const post = await this.findPostWithRelations(org.id, postId);
    return this.toAdminDetail(post);
  }

  async deleteMedia(userId: number, orgSlug: string, mediaId: string) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const media = await this.prisma.definedOrganizationGalleryMedia.findFirst({
      where: { id: mediaId, organizationId: org.id },
    });
    if (!media) throw new NotFoundException('Media not found');

    await deleteUploadByUrl(media.url);
    if (media.thumbUrl !== media.url) {
      await deleteUploadByUrl(media.thumbUrl);
    }

    const postId = media.galleryPostId;
    await this.prisma.definedOrganizationGalleryMedia.delete({ where: { id: mediaId } });

    const remaining = await this.prisma.definedOrganizationGalleryMedia.findMany({
      where: { galleryPostId: postId },
      orderBy: { position: 'asc' },
    });

    await this.prisma.$transaction(async (tx) => {
      for (let i = 0; i < remaining.length; i++) {
        await tx.definedOrganizationGalleryMedia.update({
          where: { id: remaining[i].id },
          data: { position: i },
        });
      }
      await tx.definedOrganizationGalleryPost.update({
        where: { id: postId },
        data: {
          coverMediaId: remaining[0]?.id ?? null,
          ...(remaining.length === 0
            ? {
                status: DefinedOrganizationGalleryPostStatus.DRAFT,
                publishedAt: null,
              }
            : {}),
        },
      });
    });

    return { ok: true };
  }

  async assertMediaCapacity(postId: string, incomingCount: number) {
    const current = await this.prisma.definedOrganizationGalleryMedia.count({
      where: { galleryPostId: postId },
    });
    if (current + incomingCount > MAX_MEDIA_PER_POST) {
      throw new BadRequestException(`Maximum ${MAX_MEDIA_PER_POST} images per post`);
    }
    return current;
  }

  async attachMediaRecords(
    organizationId: number,
    postId: string,
    records: {
      alt?: string;
      width?: number;
      height?: number;
      bytes?: number;
      mime: string;
      storageKey: string;
      url: string;
      thumbUrl: string;
    }[],
    startPosition: number,
  ) {
    const created = await this.prisma.$transaction(async (tx) => {
      const items = [];
      for (let i = 0; i < records.length; i++) {
        const item = await tx.definedOrganizationGalleryMedia.create({
          data: {
            organizationId,
            galleryPostId: postId,
            position: startPosition + i,
            mime: records[i].mime,
            storageKey: records[i].storageKey,
            url: records[i].url,
            thumbUrl: records[i].thumbUrl,
            alt: records[i].alt ?? null,
            width: records[i].width ?? null,
            height: records[i].height ?? null,
            bytes: records[i].bytes ?? null,
          },
        });
        items.push(item);
      }
      if (startPosition === 0) {
        await tx.definedOrganizationGalleryPost.update({
          where: { id: postId },
          data: { coverMediaId: items[0].id },
        });
      }
      return items;
    });
    return created;
  }

  async listTagsAdmin(userId: number, orgSlug: string) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const tags = await this.prisma.definedOrganizationGalleryTag.findMany({
      where: { organizationId: org.id },
      orderBy: { label: 'asc' },
    });
    return { data: tags.map((t) => ({ id: t.id, slug: t.slug, label: t.label })) };
  }

  async createTagAdmin(
    userId: number,
    orgSlug: string,
    body: { slug: string; label: string },
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const slug = body.slug?.trim().toLowerCase().replace(/^#/, '');
    const label = body.label?.trim();
    if (!slug || !label) {
      throw new BadRequestException('slug and label are required');
    }
    const tag = await this.prisma.definedOrganizationGalleryTag.create({
      data: { organizationId: org.id, slug, label },
    });
    return { id: tag.id, slug: tag.slug, label: tag.label };
  }

  private adminInclude() {
    return {
      coverMedia: true,
      media: { orderBy: { position: 'asc' as const } },
      tags: { include: { tag: true } },
    } as const;
  }

  private async findPostWithRelations(organizationId: number, postId: string) {
    const post = await this.prisma.definedOrganizationGalleryPost.findFirst({
      where: { id: postId, organizationId },
      include: this.adminInclude(),
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  private async findPostBasic(organizationId: number, postId: string) {
    const post = await this.prisma.definedOrganizationGalleryPost.findFirst({
      where: { id: postId, organizationId },
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  private parseStatus(value: string): DefinedOrganizationGalleryPostStatus {
    const normalized = value.trim().toUpperCase();
    if (normalized === 'DRAFT') return DefinedOrganizationGalleryPostStatus.DRAFT;
    if (normalized === 'PUBLISHED') return DefinedOrganizationGalleryPostStatus.PUBLISHED;
    throw new BadRequestException('status must be draft or published');
  }

  private resolveLocation(input: {
    venue?: string;
    city?: string;
    state_code?: string;
  }) {
    const venue = input.venue?.trim() || null;
    const city = input.city?.trim() || null;
    let stateCode: string | null = null;
    let stateName: string | null = null;
    if (input.state_code?.trim()) {
      const state = findUsStateByCode(input.state_code);
      if (!state) throw new BadRequestException('Invalid state_code');
      stateCode = state.code;
      stateName = state.name;
    }
    const locationLabel = buildLocationLabel({ venue, city, stateCode, stateName });
    return { venue, city, stateCode, stateName, locationLabel: locationLabel || null };
  }

  private async resolveTagIds(organizationId: number, slugs: string[]) {
    const normalized = [...new Set(slugs.map((s) => s.trim().toLowerCase()))];
    const tags = await this.prisma.definedOrganizationGalleryTag.findMany({
      where: { organizationId, slug: { in: normalized } },
    });
    if (tags.length !== normalized.length) {
      const found = new Set(tags.map((t) => t.slug));
      const missing = normalized.filter((s) => !found.has(s));
      throw new BadRequestException(`Unknown tags: ${missing.join(', ')}`);
    }
    return tags.map((t) => t.id);
  }

  private toAdminListItem(row: {
    id: string;
    title: string;
    status: DefinedOrganizationGalleryPostStatus;
    locationLabel: string | null;
    publishedAt: Date | null;
    coverMedia: { url: string; thumbUrl: string } | null;
    media: { id: string }[];
    tags: { tag: { slug: string; label: string } }[];
  }) {
    return {
      id: row.id,
      title: row.title,
      status: row.status.toLowerCase(),
      location_label: row.locationLabel,
      published_at: row.publishedAt?.toISOString() ?? null,
      media_count: row.media.length,
      cover: row.coverMedia
        ? { url: row.coverMedia.url, thumb_url: row.coverMedia.thumbUrl }
        : null,
      tags: row.tags.map((t) => ({ slug: t.tag.slug, label: t.tag.label })),
    };
  }

  private toAdminDetail(row: {
    id: string;
    title: string;
    caption: string | null;
    eventDate: Date | null;
    venue: string | null;
    city: string | null;
    stateCode: string | null;
    stateName: string | null;
    locationLabel: string | null;
    status: DefinedOrganizationGalleryPostStatus;
    publishedAt: Date | null;
    sortOrder: number;
    coverMedia: { id: string; url: string; thumbUrl: string } | null;
    media: {
      id: string;
      position: number;
      url: string;
      thumbUrl: string;
      alt: string | null;
      width: number | null;
      height: number | null;
      mime: string;
    }[];
    tags: { tag: { slug: string; label: string } }[];
  }) {
    return {
      id: row.id,
      title: row.title,
      caption: row.caption,
      event_date: row.eventDate
        ? row.eventDate.toISOString().slice(0, 10)
        : null,
      venue: row.venue,
      city: row.city,
      state_code: row.stateCode,
      state_name: row.stateName,
      location_label: row.locationLabel,
      status: row.status.toLowerCase(),
      published_at: row.publishedAt?.toISOString() ?? null,
      sort_order: row.sortOrder,
      tags: row.tags.map((t) => ({ slug: t.tag.slug, label: t.tag.label })),
      media: row.media.map((m) => ({
        id: m.id,
        position: m.position,
        url: m.url,
        thumb_url: m.thumbUrl,
        alt: m.alt,
        width: m.width,
        height: m.height,
        mime: m.mime,
      })),
      cover_media_id: row.coverMedia?.id ?? row.media[0]?.id ?? null,
    };
  }
}
