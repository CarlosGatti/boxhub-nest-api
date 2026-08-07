import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { DefinedClient } from '@generated/defined-client/defined-client.model';
import { DefinedProject } from '@generated/defined-project/defined-project.model';
import { DefinedInternalNote } from '@generated/defined-internal-note/defined-internal-note.model';
import { DefinedIntakeForm } from '@generated/defined-intake-form/defined-intake-form.model';
import { DefinedIntakeFormType } from '@generated/prisma/defined-intake-form-type.enum';
import { User } from '@generated/user/user.model';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import { DefinedOrganizationService } from '../defined-organization/defined-organization.service';
import { GraphQLJSON } from 'graphql-type-json';
import { CreateDefinedClientInput } from './dto/create-defined-client.input';
import { UpdateDefinedClientInput } from './dto/update-defined-client.input';
import { CreateDefinedProjectInput } from './dto/create-defined-project.input';
import { UpdateDefinedProjectInput } from './dto/update-defined-project.input';
import { ChangeDefinedProjectStatusInput } from './dto/change-defined-project-status.input';
import { CreateDefinedInternalNoteInput } from './dto/create-defined-internal-note.input';
import { DefinedClientFilterInput } from './dto/defined-client-filter.input';
import { DefinedProjectFilterInput } from './dto/defined-project-filter.input';
import { CreateDefinedIntakeFormInput } from './dto/create-defined-intake-form.input';
import { SubmitDefinedIntakeFormInput } from './dto/submit-defined-intake-form.input';
import { MarkDefinedIntakeFormReviewedInput } from './dto/mark-defined-intake-form-reviewed.input';
import { DefinedIntakeShareLinkPayload } from './types/defined-intake-share-link-payload.type';
import { DefinedService } from './defined.service';

type GqlContext = {
  req?: { headers?: Record<string, string | string[]> };
};

@Resolver()
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DefinedResolver {
  constructor(
    private readonly definedService: DefinedService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  private async resolveOrganizationId(
    user: User,
    organizationIdArg: number | undefined,
    context: GqlContext,
  ): Promise<number> {
    const organizationId = this.organizationService.resolveOrganizationId(
      organizationIdArg,
      context.req?.headers?.['x-defined-organization-id'],
    );
    await this.organizationService.assertMember(user.id, organizationId);
    return organizationId;
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedClient, { name: 'createDefinedClient' })
  async createDefinedClient(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: CreateDefinedClientInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.createClient(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedClient], { name: 'definedClients' })
  async definedClients(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('filter', { nullable: true }) filter?: DefinedClientFilterInput,
    @Args('take', { type: () => Int, nullable: true, defaultValue: 50 })
    take?: number,
    @Args('skip', { type: () => Int, nullable: true, defaultValue: 0 })
    skip?: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.listClients(
      organizationId,
      filter,
      take ?? 50,
      skip ?? 0,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedClient, { name: 'definedClient' })
  async definedClient(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.getClient(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedClient, { name: 'updateDefinedClient' })
  async updateDefinedClient(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: UpdateDefinedClientInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.updateClient(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProject, { name: 'createDefinedProject' })
  async createDefinedProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: CreateDefinedProjectInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.createProject(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedProject], { name: 'definedProjects' })
  async definedProjects(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('filter', { nullable: true }) filter?: DefinedProjectFilterInput,
    @Args('take', { type: () => Int, nullable: true, defaultValue: 50 })
    take?: number,
    @Args('skip', { type: () => Int, nullable: true, defaultValue: 0 })
    skip?: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.listProjects(
      organizationId,
      filter,
      take ?? 50,
      skip ?? 0,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedProject, { name: 'definedProject' })
  async definedProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.getProject(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProject, { name: 'updateDefinedProject' })
  async updateDefinedProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: UpdateDefinedProjectInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.updateProject(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProject, { name: 'changeDefinedProjectStatus' })
  async changeDefinedProjectStatus(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: ChangeDefinedProjectStatusInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.changeProjectStatus(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInternalNote, { name: 'createDefinedInternalNote' })
  async createDefinedInternalNote(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: CreateDefinedInternalNoteInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.createInternalNote(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedInternalNote], { name: 'definedInternalNotesByClient' })
  async definedInternalNotesByClient(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('clientId', { type: () => Int }) clientId: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.listInternalNotesByClient(
      organizationId,
      clientId,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedInternalNote], { name: 'definedInternalNotesByProject' })
  async definedInternalNotesByProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('projectId', { type: () => Int }) projectId: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.listInternalNotesByProject(
      organizationId,
      projectId,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedIntakeShareLinkPayload, {
    name: 'generateDefinedIntakeShareLink',
  })
  async generateDefinedIntakeShareLink(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('intakeFormId', { type: () => Int }) intakeFormId: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.generateIntakeShareLink(
      organizationId,
      intakeFormId,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedIntakeForm, { name: 'createDefinedIntakeForm' })
  async createDefinedIntakeForm(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: CreateDefinedIntakeFormInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.createIntakeForm(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedIntakeForm], { name: 'definedIntakeFormsByClient' })
  async definedIntakeFormsByClient(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('clientId', { type: () => Int }) clientId: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.listIntakeFormsByClient(
      organizationId,
      clientId,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedIntakeForm], { name: 'definedIntakeFormsByProject' })
  async definedIntakeFormsByProject(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('projectId', { type: () => Int }) projectId: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.listIntakeFormsByProject(
      organizationId,
      projectId,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedIntakeForm, { name: 'definedIntakeForm' })
  async definedIntakeForm(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.getIntakeForm(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedIntakeForm, { name: 'submitDefinedIntakeForm' })
  async submitDefinedIntakeForm(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: SubmitDefinedIntakeFormInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.submitIntakeForm(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedIntakeForm, { name: 'markDefinedIntakeFormReviewed' })
  async markDefinedIntakeFormReviewed(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: GqlContext,
    @Args('input') input: MarkDefinedIntakeFormReviewedInput,
  ) {
    const organizationId = await this.resolveOrganizationId(
      user,
      organizationIdArg,
      context,
    );
    return this.definedService.markIntakeFormReviewed(organizationId, input);
  }

  @RequireApp('DEFINED')
  @Query(() => GraphQLJSON, { name: 'definedIntakeTemplate' })
  async definedIntakeTemplate(
    @Args('formType', { type: () => DefinedIntakeFormType })
    formType: DefinedIntakeFormType,
  ) {
    return this.definedService.getIntakeTemplate(formType as any);
  }
}
