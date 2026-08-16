import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DefinedOrganizationGalleryPostStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { parsePagination, paginatedResponse } from '../utils/pagination.util';
import { OrgSiteContextService } from './org-site-context.service';

@Injectable()
export class GalleryPublicService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly context: OrgSiteContextService,
  ) {}

  async listPosts(
    orgSlug: string,
    query: { tag?: string; state?: string; q?: string; page?: string; per_page?: string },
  ) {
    const org = await this.context.resolveOrganizationBySlug(orgSlug);
    const { page, perPage, skip } = parsePagination(query);

    const where: Prisma.DefinedOrganizationGalleryPostWhereInput = {
      organizationId: org.id,
      status: DefinedOrganizationGalleryPostStatus.PUBLISHED,
      media: { some: {} },
    };

    if (query.state?.trim()) {
      where.stateCode = query.state.trim().toUpperCase();
    }

    if (query.tag?.trim()) {
      where.tags = {
        some: { tag: { slug: query.tag.trim().toLowerCase() } },
      };
    }

    if (query.q?.trim()) {
      const q = query.q.trim();
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { caption: { contains: q, mode: 'insensitive' } },
        { city: { contains: q, mode: 'insensitive' } },
        { venue: { contains: q, mode: 'insensitive' } },
        { tags: { some: { tag: { slug: { contains: q, mode: 'insensitive' } } } } },
        { tags: { some: { tag: { label: { contains: q, mode: 'insensitive' } } } } },
      ];
    }

    const [rows, total] = await Promise.all([
      this.prisma.definedOrganizationGalleryPost.findMany({
        where,
        include: {
          coverMedia: true,
          media: { orderBy: { position: 'asc' }, take: 1 },
          tags: { include: { tag: true } },
          _count: { select: { media: true } },
        },
        orderBy: [{ publishedAt: 'desc' }, { sortOrder: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: perPage,
      }),
      this.prisma.definedOrganizationGalleryPost.count({ where }),
    ]);

    return paginatedResponse(
      rows.map((row) => this.toFeedItem(row)),
      total,
      page,
      perPage,
    );
  }

  async getPost(orgSlug: string, postId: string) {
    const org = await this.context.resolveOrganizationBySlug(orgSlug);
    const post = await this.prisma.definedOrganizationGalleryPost.findFirst({
      where: {
        id: postId,
        organizationId: org.id,
        status: DefinedOrganizationGalleryPostStatus.PUBLISHED,
        media: { some: {} },
      },
      include: {
        media: { orderBy: { position: 'asc' } },
        tags: { include: { tag: true } },
      },
    });
    if (!post) throw new NotFoundException('Post not found');
    return this.toDetail(post);
  }

  async listTags(orgSlug: string) {
    const org = await this.context.resolveOrganizationBySlug(orgSlug);
    const tags = await this.prisma.definedOrganizationGalleryTag.findMany({
      where: {
        organizationId: org.id,
        posts: {
          some: {
            post: {
              status: DefinedOrganizationGalleryPostStatus.PUBLISHED,
              media: { some: {} },
            },
          },
        },
      },
      orderBy: { label: 'asc' },
    });
    return {
      data: tags.map((t) => ({ slug: t.slug, label: t.label })),
    };
  }

  private toFeedItem(row: {
    id: string;
    title: string;
    caption: string | null;
    eventDate: Date | null;
    locationLabel: string | null;
    city: string | null;
    stateCode: string | null;
    stateName: string | null;
    coverMedia: {
      id: string;
      url: string;
      thumbUrl: string;
      alt: string | null;
      width: number | null;
      height: number | null;
    } | null;
    media: {
      id: string;
      url: string;
      thumbUrl: string;
      alt: string | null;
      width: number | null;
      height: number | null;
    }[];
    tags: { tag: { slug: string; label: string } }[];
    _count: { media: number };
  }) {
    const cover = row.coverMedia ?? row.media[0] ?? null;
    return {
      id: row.id,
      title: row.title,
      caption: row.caption,
      event_date: row.eventDate
        ? row.eventDate.toISOString().slice(0, 10)
        : null,
      location_label: row.locationLabel,
      city: row.city,
      state_code: row.stateCode,
      state_name: row.stateName,
      tags: row.tags.map((t) => ({ slug: t.tag.slug, label: t.tag.label })),
      media_count: row._count.media,
      cover: cover
        ? {
            id: cover.id,
            url: cover.url,
            thumb_url: cover.thumbUrl,
            alt: cover.alt,
            width: cover.width,
            height: cover.height,
          }
        : null,
    };
  }

  private toDetail(row: {
    id: string;
    title: string;
    caption: string | null;
    eventDate: Date | null;
    venue: string | null;
    city: string | null;
    stateCode: string | null;
    stateName: string | null;
    locationLabel: string | null;
    media: {
      id: string;
      position: number;
      url: string;
      thumbUrl: string;
      alt: string | null;
      width: number | null;
      height: number | null;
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
      tags: row.tags.map((t) => ({ slug: t.tag.slug, label: t.tag.label })),
      media: row.media.map((m) => ({
        id: m.id,
        position: m.position,
        url: m.url,
        thumb_url: m.thumbUrl,
        alt: m.alt,
        width: m.width,
        height: m.height,
      })),
    };
  }
}
