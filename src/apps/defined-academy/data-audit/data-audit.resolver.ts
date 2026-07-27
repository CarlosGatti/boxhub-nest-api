import { UseGuards } from '@nestjs/common';
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from '@generated/user/user.model';
import { JwtAuthGuard } from '../../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../../domains/user/current-user.decorator';
import {
  DataAuditFindingsFilterInput,
  DataAuditProfilesFilterInput,
  UpdateDataAuditFindingStatusInput,
  UpdateDataAuditSchemaFieldInput,
} from './dto/data-audit.inputs';
import { CreateDataAuditShareInput, DataAuditShareLinkType } from './types/data-audit-share.types';
import { DataAuditShareService } from './services/data-audit-share.service';
import { DataAuditService } from './services/data-audit.service';
import {
  DataAuditFindingConnectionType,
  DataAuditFindingType,
  DataAuditOverviewType,
  DataAuditProfileConnectionType,
  DataAuditProfileDetailType,
  DataAuditRunType,
  DataAuditSchemaFieldType,
} from './types/data-audit.types';

/**
 * Data Audit Lab — DEFINED admin only.
 * Conceptual permissions (future granular roles):
 * - data-audit.read  → queries
 * - data-audit.run   → startDataAuditRun
 * - data-audit.review → finding/schema mutations
 * - data-audit.share → create/revoke share links
 */
@Resolver()
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DataAuditResolver {
  constructor(
    private readonly dataAuditService: DataAuditService,
    private readonly shareService: DataAuditShareService,
  ) {}

  @RequireApp('DEFINED')
  @Query(() => DataAuditOverviewType, { name: 'dataAuditOverview' })
  async dataAuditOverview() {
    return this.dataAuditService.getOverview();
  }

  @RequireApp('DEFINED')
  @Query(() => [DataAuditRunType], { name: 'dataAuditRuns' })
  async dataAuditRuns(
    @Args('take', { type: () => Int, nullable: true, defaultValue: 20 })
    take?: number,
  ) {
    return this.dataAuditService.listRuns(take);
  }

  @RequireApp('DEFINED')
  @Query(() => DataAuditRunType, { name: 'dataAuditRun', nullable: true })
  async dataAuditRun(@Args('id', { type: () => Int }) id: number) {
    return this.dataAuditService.getRun(id);
  }

  @RequireApp('DEFINED')
  @Query(() => DataAuditProfileConnectionType, {
    name: 'dataAuditProfiles',
  })
  async dataAuditProfiles(
    @Args('filter', { nullable: true }) filter?: DataAuditProfilesFilterInput,
  ) {
    return this.dataAuditService.listProfiles(filter ?? {});
  }

  @RequireApp('DEFINED')
  @Query(() => DataAuditProfileDetailType, {
    name: 'dataAuditProfile',
    nullable: true,
  })
  async dataAuditProfile(
    @Args('id', { type: () => Int }) id: number,
    @Args('includeRaw', { type: () => Boolean, nullable: true, defaultValue: false })
    includeRaw?: boolean,
  ) {
    return this.dataAuditService.getProfile(id, includeRaw);
  }

  @RequireApp('DEFINED')
  @Query(() => [DataAuditSchemaFieldType], { name: 'dataAuditSchemaFields' })
  async dataAuditSchemaFields(
    @Args('auditRunId', { type: () => Int, nullable: true })
    auditRunId?: number,
  ) {
    return this.dataAuditService.listSchemaFields(auditRunId);
  }

  @RequireApp('DEFINED')
  @Query(() => DataAuditFindingConnectionType, {
    name: 'dataAuditFindings',
  })
  async dataAuditFindings(
    @Args('filter', { nullable: true }) filter?: DataAuditFindingsFilterInput,
  ) {
    return this.dataAuditService.listFindings(filter ?? {});
  }

  @RequireApp('DEFINED')
  @Mutation(() => DataAuditRunType, { name: 'startDataAuditRun' })
  async startDataAuditRun(@CurrentUser() user: User) {
    return this.dataAuditService.startAudit(user.id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DataAuditFindingType, {
    name: 'updateDataAuditFindingStatus',
  })
  async updateDataAuditFindingStatus(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDataAuditFindingStatusInput,
    @CurrentUser() user: User,
  ) {
    return this.dataAuditService.updateFindingStatus(
      id,
      input.status,
      user.id,
      input.reviewNote,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DataAuditSchemaFieldType, {
    name: 'updateDataAuditSchemaField',
  })
  async updateDataAuditSchemaField(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDataAuditSchemaFieldInput,
    @CurrentUser() user: User,
  ) {
    return this.dataAuditService.updateSchemaField(id, input, user.id);
  }

  @RequireApp('DEFINED')
  @Query(() => [DataAuditShareLinkType], { name: 'dataAuditShares' })
  async dataAuditShares(
    @Args('take', { type: () => Int, nullable: true, defaultValue: 20 })
    take?: number,
  ) {
    return this.shareService.listShares(take);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DataAuditShareLinkType, { name: 'createDataAuditShareLink' })
  async createDataAuditShareLink(
    @Args('input', {
      type: () => CreateDataAuditShareInput,
      nullable: true,
    })
    input: CreateDataAuditShareInput | null,
    @CurrentUser() user: User,
  ) {
    return this.shareService.createShare(user.id, input ?? {});
  }

  @RequireApp('DEFINED')
  @Mutation(() => DataAuditShareLinkType, { name: 'revokeDataAuditShareLink' })
  async revokeDataAuditShareLink(
    @Args('id', { type: () => Int }) id: number,
    @CurrentUser() user: User,
  ) {
    return this.shareService.revokeShare(id, user.id);
  }
}
