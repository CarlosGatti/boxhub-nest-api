import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import { User } from '@generated/user/user.model';
import { CspOperationsService } from './csp-operations.service';
import {
  CspAccountabilitySummaryView,
  CspCreateDisplaySessionResult,
  CspDeescalationMetricsView,
  CspDeescalationRequestListView,
  CspDeescalationRequestView,
  CspDisplayProfileView,
  CspHousingDashboardView,
  CspInmateListView,
  CspInmateView,
  CspOperationsContextView,
} from './types/csp-operations.types';
import {
  CspAcknowledgeShiftHandoffInput,
  CspAssignInmateHousingInput,
  CspCreateDeescalationRequestInput,
  CspCreateDisplaySessionInput,
  CspDeescalationRequestsQueryInput,
  CspFacilityScopeInput,
  CspInmatesQueryInput,
  CspRecordAccountabilitySnapshotInput,
  CspRevokeDisplaySessionInput,
  CspSetInmateTemporaryStatusInput,
  CspTransitionDeescalationRequestInput,
  CspUpsertDisplayProfileInput,
  CspUpsertInmateInput,
} from './dto/csp-operations.inputs';

@Resolver()
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class CspOperationsResolver {
  constructor(private readonly ops: CspOperationsService) {}

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspOperationsContextView, { name: 'cspOperationsContext' })
  cspOperationsContext(
    @CurrentUser() user: User,
    @Args('facilityCode') facilityCode: string,
  ) {
    return this.ops.cspOperationsContext(user.id, facilityCode);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspHousingDashboardView, { name: 'cspHousingDashboard' })
  cspHousingDashboard(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.ops.cspHousingDashboard(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspInmateListView, { name: 'cspInmates' })
  cspInmates(
    @CurrentUser() user: User,
    @Args('input') input: CspInmatesQueryInput,
  ) {
    return this.ops.cspInmates(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspInmateView, { name: 'cspUpsertInmate' })
  cspUpsertInmate(
    @CurrentUser() user: User,
    @Args('input') input: CspUpsertInmateInput,
  ) {
    return this.ops.cspUpsertInmate(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspInmateView, { name: 'cspAssignInmateHousing' })
  cspAssignInmateHousing(
    @CurrentUser() user: User,
    @Args('input') input: CspAssignInmateHousingInput,
  ) {
    return this.ops.cspAssignInmateHousing(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspInmateView, { name: 'cspSetInmateTemporaryStatus' })
  cspSetInmateTemporaryStatus(
    @CurrentUser() user: User,
    @Args('input') input: CspSetInmateTemporaryStatusInput,
  ) {
    return this.ops.cspSetInmateTemporaryStatus(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspAccountabilitySummaryView, { name: 'cspAccountabilitySummary' })
  cspAccountabilitySummary(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.ops.cspAccountabilitySummary(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspAccountabilitySummaryView, {
    name: 'cspRecordAccountabilitySnapshot',
  })
  cspRecordAccountabilitySnapshot(
    @CurrentUser() user: User,
    @Args('input') input: CspRecordAccountabilitySnapshotInput,
  ) {
    return this.ops.cspRecordAccountabilitySnapshot(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspDeescalationRequestListView, { name: 'cspDeescalationRequests' })
  cspDeescalationRequests(
    @CurrentUser() user: User,
    @Args('input') input: CspDeescalationRequestsQueryInput,
  ) {
    return this.ops.cspDeescalationRequests(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspDeescalationMetricsView, { name: 'cspDeescalationMetrics' })
  cspDeescalationMetrics(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.ops.cspDeescalationMetrics(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspDeescalationRequestView, {
    name: 'cspCreateDeescalationRequest',
  })
  cspCreateDeescalationRequest(
    @CurrentUser() user: User,
    @Args('input') input: CspCreateDeescalationRequestInput,
  ) {
    return this.ops.cspCreateDeescalationRequest(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspDeescalationRequestView, {
    name: 'cspTransitionDeescalationRequest',
  })
  cspTransitionDeescalationRequest(
    @CurrentUser() user: User,
    @Args('input') input: CspTransitionDeescalationRequestInput,
  ) {
    return this.ops.cspTransitionDeescalationRequest(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => Boolean, { name: 'cspAcknowledgeShiftHandoff' })
  cspAcknowledgeShiftHandoff(
    @CurrentUser() user: User,
    @Args('input') input: CspAcknowledgeShiftHandoffInput,
  ) {
    return this.ops.cspAcknowledgeShiftHandoff(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => [CspDisplayProfileView], { name: 'cspDisplayProfiles' })
  cspDisplayProfiles(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.ops.cspDisplayProfiles(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspDisplayProfileView, { name: 'cspUpsertDisplayProfile' })
  cspUpsertDisplayProfile(
    @CurrentUser() user: User,
    @Args('input') input: CspUpsertDisplayProfileInput,
  ) {
    return this.ops.cspUpsertDisplayProfile(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspCreateDisplaySessionResult, {
    name: 'cspCreateDisplaySession',
  })
  cspCreateDisplaySession(
    @CurrentUser() user: User,
    @Args('input') input: CspCreateDisplaySessionInput,
  ) {
    return this.ops.cspCreateDisplaySession(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => Boolean, { name: 'cspRevokeDisplaySession' })
  cspRevokeDisplaySession(
    @CurrentUser() user: User,
    @Args('input') input: CspRevokeDisplaySessionInput,
  ) {
    return this.ops.cspRevokeDisplaySession(user.id, input);
  }
}