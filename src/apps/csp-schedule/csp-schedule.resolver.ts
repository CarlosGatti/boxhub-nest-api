import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import { User } from '@generated/user/user.model';
import { CspScheduleService } from './csp-schedule.service';
import {
  CspAssignReplacementInput,
  CspBatchEditInput,
  CspCreateDraftInput,
  CspDailyRosterInput,
  CspPreviewNextMonthInput,
  CspPublishInput,
  CspRecordAbsenceInput,
  CspRemoveAbsenceInput,
  CspScheduleMonthQueryInput,
  CspUnitScopeInput,
} from './dto/csp-schedule.inputs';
import {
  CspBatchEditResult,
  CspCoverageView,
  CspCreateDraftResult,
  CspDailyRosterView,
  CspMyScheduleResult,
  CspPreviewMonthResult,
  CspPublishResult,
  CspRemoveAbsenceResult,
  CspRevisionCompareView,
  CspCallOffsTrackerView,
  CspScheduleMonthView,
  CspUnitContextView,
} from './types/csp-schedule.types';
import { CspScheduleReplacement } from '@generated/csp-schedule-replacement/csp-schedule-replacement.model';
import { CspScheduleAbsence } from '@generated/csp-schedule-absence/csp-schedule-absence.model';

@Resolver()
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class CspScheduleResolver {
  constructor(private readonly schedule: CspScheduleService) {}

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspUnitContextView, { name: 'cspUnitContext' })
  cspUnitContext(
    @CurrentUser() user: User,
    @Args('unitCode') unitCode: string,
  ) {
    return this.schedule.cspUnitContext(user.id, unitCode);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspMyScheduleResult, { name: 'cspMySchedule' })
  cspMySchedule(
    @CurrentUser() user: User,
    @Args('input') scope: CspUnitScopeInput,
    @Args('from') from: Date,
    @Args('to') to: Date,
  ) {
    return this.schedule.cspMySchedule(user.id, scope.unitCode, from, to);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspScheduleMonthView, { name: 'cspScheduleMonth' })
  cspScheduleMonth(
    @CurrentUser() user: User,
    @Args('input') input: CspScheduleMonthQueryInput,
  ) {
    return this.schedule.cspScheduleMonth(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspCallOffsTrackerView, { name: 'cspCallOffsTracker' })
  cspCallOffsTracker(
    @CurrentUser() user: User,
    @Args('input') input: CspScheduleMonthQueryInput,
  ) {
    return this.schedule.cspCallOffsTracker(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspDailyRosterView, { name: 'cspDailyRoster' })
  cspDailyRoster(
    @CurrentUser() user: User,
    @Args('input') input: CspDailyRosterInput,
  ) {
    return this.schedule.cspDailyRoster(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspCoverageView, { name: 'cspCoverage' })
  cspCoverage(
    @CurrentUser() user: User,
    @Args('input') input: CspScheduleMonthQueryInput,
  ) {
    return this.schedule.cspCoverage(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspPreviewMonthResult, { name: 'cspPreviewNextMonth' })
  cspPreviewNextMonth(
    @CurrentUser() user: User,
    @Args('input') input: CspPreviewNextMonthInput,
  ) {
    return this.schedule.cspPreviewNextMonth(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Query(() => CspRevisionCompareView, { name: 'cspCompareRevisions' })
  cspCompareRevisions(
    @CurrentUser() user: User,
    @Args('unitCode') unitCode: string,
    @Args('fromRevisionId') fromRevisionId: string,
    @Args('toRevisionId') toRevisionId: string,
  ) {
    return this.schedule.cspCompareRevisions(
      user.id,
      unitCode,
      fromRevisionId,
      toRevisionId,
    );
  }

  @RequireApp('CSP_SCHEDULE')
  @Mutation(() => CspCreateDraftResult, { name: 'cspCreateDraft' })
  cspCreateDraft(
    @CurrentUser() user: User,
    @Args('input') input: CspCreateDraftInput,
  ) {
    return this.schedule.cspCreateDraft(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Mutation(() => CspBatchEditResult, { name: 'cspBatchEdit' })
  cspBatchEdit(
    @CurrentUser() user: User,
    @Args('input') input: CspBatchEditInput,
  ) {
    return this.schedule.cspBatchEdit(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Mutation(() => CspPublishResult, { name: 'cspPublishSchedule' })
  cspPublishSchedule(
    @CurrentUser() user: User,
    @Args('input') input: CspPublishInput,
  ) {
    return this.schedule.cspPublish(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Mutation(() => CspScheduleAbsence, { name: 'cspRecordAbsence' })
  cspRecordAbsence(
    @CurrentUser() user: User,
    @Args('input') input: CspRecordAbsenceInput,
  ) {
    return this.schedule.cspRecordAbsence(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Mutation(() => CspRemoveAbsenceResult, { name: 'cspRemoveAbsence' })
  cspRemoveAbsence(
    @CurrentUser() user: User,
    @Args('input') input: CspRemoveAbsenceInput,
  ) {
    return this.schedule.cspRemoveAbsence(user.id, input);
  }

  @RequireApp('CSP_SCHEDULE')
  @Mutation(() => CspScheduleReplacement, { name: 'cspAssignReplacement' })
  cspAssignReplacement(
    @CurrentUser() user: User,
    @Args('input') input: CspAssignReplacementInput,
  ) {
    return this.schedule.cspAssignReplacement(user.id, input);
  }
}