import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DefinedOrganizationBlogPostStatus,
} from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';
import { DefinedOrganizationService } from '../defined-organization/defined-organization.service';
import {
  CreateDefinedOrganizationBlogPostInput,
  DefinedOrganizationBlogPostsFilterInput,
  UpdateDefinedOrganizationBlogPostInput,
} from './dto/defined-organization-blog-post.input';
import {
  BlogPostEntity,
  DefinedOrganizationBlogPostType,
} from './types/defined-organization-blog-post.type';
import {
  estimateReadingTimeMinutes,
  normalizeTags,
  slugifyBlogPost,
} from './utils/blog-post.util';

@Injectable()
export class DefinedOrgBlogService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  async assertBlogManager(userId: number, organizationId: number) {
    return this.organizationService.assertMember(userId, organizationId);
  }

  private toType(post: BlogPostEntity): DefinedOrganizationBlogPostType {
    return {
      id: post.id,
      organizationId: post.organizationId,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      coverImageUrl: post.coverImageUrl,
      authorName: post.authorName,
      status: post.status,
      publishedAt: post.publishedAt,
      tags: post.tags ?? [],
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      readingTimeMinutes: post.readingTimeMinutes,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    };
  }

  private async ensureUniqueSlug(
    organizationId: number,
    slug: string,
    excludeId?: string,
  ) {
    const existing = await this.prisma.definedOrganizationBlogPost.findFirst({
      where: {
        organizationId,
        slug,
        ...(excludeId ? { NOT: { id: excludeId } } : {}),
      },
    });
    if (existing) {
      throw new BadRequestException(
        `A blog post with slug "${slug}" already exists in this organization`,
      );
    }
  }

  private resolveSlug(title: string, slug?: string | null) {
    const base = slugifyBlogPost(slug?.trim() || title);
    if (!base) {
      throw new BadRequestException('Could not generate a valid slug');
    }
    return base;
  }

  private buildExcerpt(excerpt: string | undefined, body: string) {
    if (excerpt?.trim()) {
      return excerpt.trim().slice(0, 500);
    }
    const plain = body.replace(/\s+/g, ' ').trim();
    return plain.slice(0, 280) + (plain.length > 280 ? '…' : '');
  }

  async listPosts(
    userId: number,
    organizationId: number,
    filter?: DefinedOrganizationBlogPostsFilterInput,
  ) {
    await this.assertBlogManager(userId, organizationId);

    const take = Math.min(Math.max(filter?.take ?? 24, 1), 100);
    const skip = Math.max(filter?.skip ?? 0, 0);
    const tag = filter?.tag?.trim().toLowerCase();

    const posts = await this.prisma.definedOrganizationBlogPost.findMany({
      where: {
        organizationId,
        ...(filter?.status ? { status: filter.status } : {}),
        ...(tag ? { tags: { has: tag } } : {}),
      },
      orderBy: [{ publishedAt: 'desc' }, { updatedAt: 'desc' }],
      take,
      skip,
    });

    return posts.map((post) => this.toType(post));
  }

  async getPost(userId: number, organizationId: number, id: string) {
    await this.assertBlogManager(userId, organizationId);
    const post = await this.ensurePostInOrg(id, organizationId);
    return this.toType(post);
  }

  async getPostBySlug(userId: number, organizationId: number, slug: string) {
    await this.assertBlogManager(userId, organizationId);
    const post = await this.prisma.definedOrganizationBlogPost.findFirst({
      where: { organizationId, slug: slug.trim() },
    });
    if (!post) {
      throw new NotFoundException(`Blog post slug "${slug}" not found`);
    }
    return this.toType(post);
  }

  async createPost(
    userId: number,
    organizationId: number,
    input: CreateDefinedOrganizationBlogPostInput,
  ) {
    await this.assertBlogManager(userId, organizationId);

    const slug = this.resolveSlug(input.title, input.slug);
    await this.ensureUniqueSlug(organizationId, slug);

    const body = input.body.trim();
    const status = input.status ?? DefinedOrganizationBlogPostStatus.DRAFT;
    const publishedAt =
      status === DefinedOrganizationBlogPostStatus.PUBLISHED
        ? new Date()
        : null;

    const created = await this.prisma.definedOrganizationBlogPost.create({
      data: {
        organizationId,
        slug,
        title: input.title.trim(),
        excerpt: this.buildExcerpt(input.excerpt, body),
        body,
        coverImageUrl: input.coverImageUrl ?? null,
        authorName: input.authorName?.trim() || null,
        status,
        publishedAt,
        tags: normalizeTags(input.tags),
        seoTitle: input.seoTitle?.trim() || null,
        seoDescription: input.seoDescription?.trim() || null,
        readingTimeMinutes: estimateReadingTimeMinutes(body),
        createdByUserId: userId,
      },
    });

    return this.toType(created);
  }

  async updatePost(
    userId: number,
    organizationId: number,
    input: UpdateDefinedOrganizationBlogPostInput,
  ) {
    await this.assertBlogManager(userId, organizationId);
    const existing = await this.ensurePostInOrg(input.id, organizationId);

    let slug = existing.slug;
    if (input.slug !== undefined) {
      slug = this.resolveSlug(input.title ?? existing.title, input.slug);
      await this.ensureUniqueSlug(organizationId, slug, existing.id);
    } else if (input.title !== undefined) {
      // keep slug unless explicitly changed
    }

    const body =
      input.body !== undefined ? input.body.trim() : existing.body;
    const status = input.status ?? existing.status;

    let publishedAt = existing.publishedAt;
    if (
      status === DefinedOrganizationBlogPostStatus.PUBLISHED &&
      !publishedAt
    ) {
      publishedAt = new Date();
    }
    if (status === DefinedOrganizationBlogPostStatus.DRAFT) {
      publishedAt = null;
    }

    const updated = await this.prisma.definedOrganizationBlogPost.update({
      where: { id: existing.id },
      data: {
        ...(input.title !== undefined ? { title: input.title.trim() } : {}),
        slug,
        ...(input.excerpt !== undefined
          ? { excerpt: this.buildExcerpt(input.excerpt, body) }
          : input.body !== undefined
            ? { excerpt: this.buildExcerpt(undefined, body) }
            : {}),
        ...(input.body !== undefined ? { body } : {}),
        ...(input.coverImageUrl !== undefined
          ? { coverImageUrl: input.coverImageUrl }
          : {}),
        ...(input.authorName !== undefined
          ? { authorName: input.authorName?.trim() || null }
          : {}),
        status,
        publishedAt,
        ...(input.tags !== undefined
          ? { tags: normalizeTags(input.tags) }
          : {}),
        ...(input.seoTitle !== undefined ? { seoTitle: input.seoTitle } : {}),
        ...(input.seoDescription !== undefined
          ? { seoDescription: input.seoDescription }
          : {}),
        ...(input.body !== undefined
          ? { readingTimeMinutes: estimateReadingTimeMinutes(body) }
          : {}),
      },
    });

    return this.toType(updated);
  }

  async publishPost(
    userId: number,
    organizationId: number,
    id: string,
    publish = true,
  ) {
    await this.assertBlogManager(userId, organizationId);
    await this.ensurePostInOrg(id, organizationId);

    const updated = await this.prisma.definedOrganizationBlogPost.update({
      where: { id },
      data: publish
        ? {
            status: DefinedOrganizationBlogPostStatus.PUBLISHED,
            publishedAt: new Date(),
          }
        : {
            status: DefinedOrganizationBlogPostStatus.DRAFT,
            publishedAt: null,
          },
    });

    return this.toType(updated);
  }

  async archivePost(userId: number, organizationId: number, id: string) {
    await this.assertBlogManager(userId, organizationId);
    await this.ensurePostInOrg(id, organizationId);

    const updated = await this.prisma.definedOrganizationBlogPost.update({
      where: { id },
      data: { status: DefinedOrganizationBlogPostStatus.ARCHIVED },
    });

    return this.toType(updated);
  }

  async deletePost(userId: number, organizationId: number, id: string) {
    await this.assertBlogManager(userId, organizationId);
    await this.ensurePostInOrg(id, organizationId);

    await this.prisma.definedOrganizationBlogPost.delete({ where: { id } });
    return { deleted: true };
  }

  private async ensurePostInOrg(id: string, organizationId: number) {
    const post = await this.prisma.definedOrganizationBlogPost.findFirst({
      where: { id, organizationId },
    });
    if (!post) {
      throw new NotFoundException(`Blog post ${id} not found`);
    }
    return post;
  }
}
