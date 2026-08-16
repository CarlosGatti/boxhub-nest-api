import { Injectable, NotFoundException } from '@nestjs/common';
import { DefinedOrganizationBlogPostStatus } from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';
import {
  DefinedPublicBlogFeedType,
  DefinedPublicBlogPostListItemType,
  DefinedPublicBlogPostType,
  parseTagsJson,
} from './types/defined-organization-blog-post.type';

@Injectable()
export class DefinedOrgBlogPublicService {
  constructor(private readonly prisma: PrismaService) {}

  async listPublishedByOrganizationSlug(
    organizationSlug: string,
    options?: { tag?: string; take?: number; skip?: number },
  ): Promise<DefinedPublicBlogFeedType> {
    const empty: DefinedPublicBlogFeedType = {
      enabled: false,
      items: [],
      total: 0,
    };

    const organization = await this.prisma.definedOrganization.findFirst({
      where: { slug: organizationSlug.trim(), active: true },
    });

    if (!organization) {
      return empty;
    }

    const take = Math.min(Math.max(options?.take ?? 12, 1), 50);
    const skip = Math.max(options?.skip ?? 0, 0);
    const tag = options?.tag?.trim().toLowerCase();

    const where = {
      organizationId: organization.id,
      status: DefinedOrganizationBlogPostStatus.PUBLISHED,
      ...(tag ? { tags: { has: tag } } : {}),
    };

    const [rows, total] = await this.prisma.$transaction([
      this.prisma.definedOrganizationBlogPost.findMany({
        where,
        orderBy: [{ publishedAt: 'desc' }, { updatedAt: 'desc' }],
        take,
        skip,
      }),
      this.prisma.definedOrganizationBlogPost.count({ where }),
    ]);

    if (total === 0) {
      return { enabled: false, organizationName: organization.name, items: [], total: 0 };
    }

    return {
      enabled: true,
      organizationName: organization.name,
      items: rows.map((row) => this.toListItem(row)),
      total,
    };
  }

  async getPublishedPostBySlug(
    organizationSlug: string,
    postSlug: string,
  ): Promise<DefinedPublicBlogPostType | null> {
    const organization = await this.prisma.definedOrganization.findFirst({
      where: { slug: organizationSlug.trim(), active: true },
    });

    if (!organization) {
      return null;
    }

    const post = await this.prisma.definedOrganizationBlogPost.findFirst({
      where: {
        organizationId: organization.id,
        slug: postSlug.trim(),
        status: DefinedOrganizationBlogPostStatus.PUBLISHED,
      },
    });

    if (!post) {
      return null;
    }

    return {
      ...this.toListItem(post),
      body: post.body,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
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

  private toListItem(row: {
    slug: string;
    title: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    authorName: string | null;
    publishedAt: Date | null;
    tags: string[];
    readingTimeMinutes: number | null;
  }): DefinedPublicBlogPostListItemType {
    return {
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      coverImageUrl: row.coverImageUrl,
      authorName: row.authorName,
      publishedAt: row.publishedAt,
      tags: row.tags ?? [],
      readingTimeMinutes: row.readingTimeMinutes,
    };
  }
}
