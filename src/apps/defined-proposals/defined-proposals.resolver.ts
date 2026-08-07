import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DefinedProposal } from '@generated/defined-proposal/defined-proposal.model';
import { DefinedProposalStatus } from '@generated/prisma/defined-proposal-status.enum';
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
import { CreateDefinedProposalInput } from './dto/create-defined-proposal.input';
import { UpdateDefinedProposalInput } from './dto/update-defined-proposal.input';
import { DefinedProposalsService } from './defined-proposals.service';
import { DefinedProposalValidationResult } from './types/defined-proposal-validation-result.type';

@Resolver(() => DefinedProposal)
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DefinedProposalsResolver {
  constructor(
    private readonly definedProposalsService: DefinedProposalsService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  @RequireApp('DEFINED')
  @Query(() => [DefinedProposal], { name: 'definedProposals' })
  async definedProposals(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('clientId', { type: () => Int, nullable: true }) clientId?: number,
    @Args('projectId', { type: () => Int, nullable: true }) projectId?: number,
    @Args('status', { type: () => DefinedProposalStatus, nullable: true })
    status?: DefinedProposalStatus,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedProposalsService.listProposals(
      organizationId,
      clientId,
      projectId,
      status,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedProposal, { name: 'definedProposal', nullable: true })
  async definedProposal(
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
    return this.definedProposalsService.getProposal(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedProposal], { name: 'definedClientProposals' })
  async definedClientProposals(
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
    return this.definedProposalsService.getClientProposals(
      organizationId,
      clientId,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedProposal], { name: 'definedProjectProposals' })
  async definedProjectProposals(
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
    return this.definedProposalsService.getProjectProposals(
      organizationId,
      projectId,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposal, { name: 'createDefinedProposal' })
  async createDefinedProposal(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: CreateDefinedProposalInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedProposalsService.createProposal(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposal, { name: 'updateDefinedProposal' })
  async updateDefinedProposal(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDefinedProposalInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedProposalsService.updateProposal(
      organizationId,
      id,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'deleteDefinedProposal' })
  async deleteDefinedProposal(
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
    return this.definedProposalsService.deleteProposal(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposalValidationResult, {
    name: 'validateDefinedProposal',
  })
  async validateDefinedProposal(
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
    return this.definedProposalsService.validateProposal(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposal, { name: 'publishDefinedProposal' })
  async publishDefinedProposal(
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
    return this.definedProposalsService.publishProposal(
      organizationId,
      id,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposal, {
    name: 'regenerateDefinedProposalShareToken',
  })
  async regenerateDefinedProposalShareToken(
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
    return this.definedProposalsService.regenerateProposalShareToken(
      organizationId,
      id,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposal, { name: 'archiveDefinedProposal' })
  async archiveDefinedProposal(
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
    return this.definedProposalsService.archiveProposal(
      organizationId,
      id,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedProposal, { name: 'duplicateDefinedProposal' })
  async duplicateDefinedProposal(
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
    return this.definedProposalsService.duplicateProposal(
      organizationId,
      id,
      user.id,
    );
  }
}
