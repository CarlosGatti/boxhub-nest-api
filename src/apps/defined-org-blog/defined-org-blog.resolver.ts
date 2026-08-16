import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from '@generated/user/user.model';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import {
  DefinedGqlContext,
  resolveDefinedOrganizationId,
} from '../defined-organization/defined-org-context';
import { DefinedOrganizationService } from '../defined-organization/defined-organization.service';
import {
  CreateDefinedOrganizationBlogPostInput,
  DefinedOrganizationBlogPostsFilterInput,
  PublishDefinedOrganizationBlogPostInput,
  UpdateDefinedOrganizationBlogPostInput,
} from './dto/defined-organization-blog-post.input';
import { DefinedOrgBlogService } from './defined-org-blog.service';
import { DefinedOrganizationBlogPostType } from './types/defined-organization-blog-post.type';

@Resolver(() => DefinedOrganizationBlogPostType)
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DefinedOrgBlogResolver {
  constructor(
    private readonly blogService: DefinedOrgBlogService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  private async resolveOrg(
    user: User,
    organizationIdArg: number | undefined,
    context: DefinedGqlContext,
  ) {
    return resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedOrganizationBlogPostType], {
    name: 'definedOrganizationBlogPosts',
  })
  async definedOrganizationBlogPosts(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('filter', { nullable: true })
    filter?: DefinedOrganizationBlogPostsFilterInput,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.listPosts(user.id, organizationId, filter);
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedOrganizationBlogPostType, {
    name: 'definedOrganizationBlogPost',
    nullable: true,
  })
  async definedOrganizationBlogPost(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id') id: string,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.getPost(user.id, organizationId, id);
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedOrganizationBlogPostType, {
    name: 'definedOrganizationBlogPostBySlug',
    nullable: true,
  })
  async definedOrganizationBlogPostBySlug(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('slug') slug: string,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.getPostBySlug(user.id, organizationId, slug);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedOrganizationBlogPostType, {
    name: 'createDefinedOrganizationBlogPost',
  })
  async createDefinedOrganizationBlogPost(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: CreateDefinedOrganizationBlogPostInput,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.createPost(user.id, organizationId, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedOrganizationBlogPostType, {
    name: 'updateDefinedOrganizationBlogPost',
  })
  async updateDefinedOrganizationBlogPost(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: UpdateDefinedOrganizationBlogPostInput,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.updatePost(user.id, organizationId, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedOrganizationBlogPostType, {
    name: 'publishDefinedOrganizationBlogPost',
  })
  async publishDefinedOrganizationBlogPost(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: PublishDefinedOrganizationBlogPostInput,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.publishPost(
      user.id,
      organizationId,
      input.id,
      input.publish ?? true,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedOrganizationBlogPostType, {
    name: 'archiveDefinedOrganizationBlogPost',
  })
  async archiveDefinedOrganizationBlogPost(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id') id: string,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    return this.blogService.archivePost(user.id, organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'deleteDefinedOrganizationBlogPost' })
  async deleteDefinedOrganizationBlogPost(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id') id: string,
  ) {
    const organizationId = await this.resolveOrg(user, organizationIdArg, context);
    const result = await this.blogService.deletePost(user.id, organizationId, id);
    return result.deleted;
  }
}
