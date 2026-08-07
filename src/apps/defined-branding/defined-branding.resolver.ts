import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DefinedBrandingAsset } from '@generated/defined-branding-asset/defined-branding-asset.model';
import { DefinedBrandingProject } from '@generated/defined-branding-project/defined-branding-project.model';
import { DefinedBrandingSection } from '@generated/defined-branding-section/defined-branding-section.model';
import { DefinedBrandingProjectStatus } from '@generated/prisma/defined-branding-project-status.enum';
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
import { CreateDefinedBrandingAssetInput } from './dto/create-defined-branding-asset.input';
import { CreateDefinedBrandingProjectInput } from './dto/create-defined-branding-project.input';
import { CreateDefinedBrandingSectionInput } from './dto/create-defined-branding-section.input';
import { ReorderDefinedBrandingSectionsInput } from './dto/reorder-defined-branding-sections.input';
import { UpdateDefinedBrandingAssetInput } from './dto/update-defined-branding-asset.input';
import { UpdateDefinedBrandingProjectInput } from './dto/update-defined-branding-project.input';
import { UpdateDefinedBrandingProjectVisibilityInput } from './dto/update-defined-branding-project-visibility.input';
import { UpdateDefinedBrandingSectionInput } from './dto/update-defined-branding-section.input';
import { DefinedBrandingService } from './defined-branding.service';

@Resolver(() => DefinedBrandingProject)
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DefinedBrandingResolver {
  constructor(
    private readonly definedBrandingService: DefinedBrandingService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  @RequireApp('DEFINED')
  @Query(() => [DefinedBrandingProject], { name: 'definedBrandingProjects' })
  async definedBrandingProjects(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('clientId', { type: () => Int, nullable: true }) clientId?: number,
    @Args('projectId', { type: () => Int, nullable: true }) projectId?: number,
    @Args('status', { type: () => DefinedBrandingProjectStatus, nullable: true })
    status?: DefinedBrandingProjectStatus,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.listBrandingProjects(
      organizationId,
      clientId,
      projectId,
      status,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedBrandingProject, {
    name: 'definedBrandingProject',
    nullable: true,
  })
  async definedBrandingProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.getBrandingProject(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedBrandingProject, {
    name: 'definedBrandingProjectBySlug',
    nullable: true,
  })
  async definedBrandingProjectBySlug(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('slug') slug: string,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.getBrandingProjectBySlug(
      organizationId,
      slug,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedBrandingProject], { name: 'definedBrandingProjectsByClient' })
  async definedBrandingProjectsByClient(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('clientId', { type: () => Int }) clientId: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.getBrandingProjectsByClient(
      organizationId,
      clientId,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedBrandingProject], { name: 'definedBrandingProjectsByProject' })
  async definedBrandingProjectsByProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('projectId', { type: () => Int }) projectId: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.getBrandingProjectsByProject(
      organizationId,
      projectId,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingProject, { name: 'createDefinedBrandingProject' })
  async createDefinedBrandingProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: CreateDefinedBrandingProjectInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.createBrandingProject(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingProject, { name: 'updateDefinedBrandingProject' })
  async updateDefinedBrandingProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDefinedBrandingProjectInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.updateBrandingProject(
      organizationId,
      id,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingProject, { name: 'archiveDefinedBrandingProject' })
  async archiveDefinedBrandingProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.archiveBrandingProject(
      organizationId,
      id,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingProject, {
    name: 'updateDefinedBrandingProjectVisibility',
  })
  async updateDefinedBrandingProjectVisibility(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDefinedBrandingProjectVisibilityInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.updateBrandingProjectVisibility(
      organizationId,
      id,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'deleteDefinedBrandingProject' })
  async deleteDefinedBrandingProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.deleteBrandingProject(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingSection, { name: 'createDefinedBrandingSection' })
  async createDefinedBrandingSection(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: CreateDefinedBrandingSectionInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.createBrandingSection(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingSection, { name: 'updateDefinedBrandingSection' })
  async updateDefinedBrandingSection(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDefinedBrandingSectionInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.updateBrandingSection(
      organizationId,
      id,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => [DefinedBrandingSection], { name: 'reorderDefinedBrandingSections' })
  async reorderDefinedBrandingSections(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: ReorderDefinedBrandingSectionsInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.reorderBrandingSections(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'deleteDefinedBrandingSection' })
  async deleteDefinedBrandingSection(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.deleteBrandingSection(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingAsset, { name: 'createDefinedBrandingAsset' })
  async createDefinedBrandingAsset(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: CreateDefinedBrandingAssetInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.createBrandingAsset(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedBrandingAsset, { name: 'updateDefinedBrandingAsset' })
  async updateDefinedBrandingAsset(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDefinedBrandingAssetInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.updateBrandingAsset(
      organizationId,
      id,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'deleteDefinedBrandingAsset' })
  async deleteDefinedBrandingAsset(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedBrandingService.deleteBrandingAsset(organizationId, id);
  }
}
