import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  DefinedPublicBlogFeedType,
  DefinedPublicBlogPostType,
} from './types/defined-organization-blog-post.type';
import { DefinedOrgBlogPublicService } from './defined-org-blog-public.service';

@Controller('public/organizations')
export class DefinedOrgBlogPublicController {
  constructor(private readonly publicService: DefinedOrgBlogPublicService) {}

  @Get(':slug/blog')
  async listBlogPosts(
    @Param('slug') slug: string,
    @Query('tag') tag?: string,
    @Query('take') take?: string,
    @Query('skip') skip?: string,
  ): Promise<DefinedPublicBlogFeedType> {
    return this.publicService.listPublishedByOrganizationSlug(slug, {
      tag,
      take: take ? Number(take) : undefined,
      skip: skip ? Number(skip) : undefined,
    });
  }

  @Get(':slug/blog/:postSlug')
  async getBlogPost(
    @Param('slug') slug: string,
    @Param('postSlug') postSlug: string,
  ): Promise<DefinedPublicBlogPostType | { enabled: false }> {
    const post = await this.publicService.getPublishedPostBySlug(slug, postSlug);
    if (!post) {
      return { enabled: false };
    }
    return post;
  }
}
