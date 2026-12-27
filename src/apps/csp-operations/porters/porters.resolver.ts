import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../../domains/user/current-user.decorator';
import { User } from '@generated/user/user.model';
import { CspFacilityScopeInput } from '../dto/csp-operations.inputs';
import {
  CspCreatePorterAssignmentInput,
  CspEndPorterAssignmentInput,
  CspPorterAssignmentScopeInput,
  CspPorterAssignmentsQueryInput,
  CspReplacePorterAssignmentInput,
  CspUpsertPorterCalendarExceptionInput,
  CspUpsertPorterPositionInput,
  CspUpsertPorterWorkCalendarInput,
} from './dto/porter.inputs';
import { PorterAssignmentService } from './porter-assignment.service';
import { PorterCalendarService } from './porter-calendar.service';
import { PortersService } from './porters.service';
import {
  CspPorterAssignmentListView,
  CspPorterAssignmentView,
  CspPorterMetricsView,
  CspPorterPositionView,
  CspPorterWorkCalendarView,
} from './types/porter.types';

@Resolver()
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class PortersResolver {
  constructor(
    private readonly porters: PortersService,
    private readonly assignments: PorterAssignmentService,
    private readonly calendar: PorterCalendarService,
  ) {}

  @RequireApp('CSP_OPERATIONS')
  @Query(() => [CspPorterPositionView], { name: 'cspPorterPositions' })
  cspPorterPositions(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.porters.positions(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspPorterAssignmentListView, { name: 'cspPorterAssignments' })
  cspPorterAssignments(
    @CurrentUser() user: User,
    @Args('input') input: CspPorterAssignmentsQueryInput,
  ) {
    return this.assignments.list(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspPorterAssignmentView, { name: 'cspPorterAssignment' })
  cspPorterAssignment(
    @CurrentUser() user: User,
    @Args('input') input: CspPorterAssignmentScopeInput,
  ) {
    return this.assignments.one(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspPorterAssignmentListView, { name: 'cspPorterAssignmentHistory' })
  cspPorterAssignmentHistory(
    @CurrentUser() user: User,
    @Args('input') input: CspPorterAssignmentsQueryInput,
  ) {
    return this.assignments.history(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspPorterMetricsView, { name: 'cspPorterMetrics' })
  cspPorterMetrics(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.porters.metrics(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Query(() => CspPorterWorkCalendarView, {
    name: 'cspPorterWorkCalendar',
    nullable: true,
  })
  cspPorterWorkCalendar(
    @CurrentUser() user: User,
    @Args('input') input: CspFacilityScopeInput,
  ) {
    return this.calendar.workCalendar(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspPorterPositionView, { name: 'cspUpsertPorterPosition' })
  cspUpsertPorterPosition(
    @CurrentUser() user: User,
    @Args('input') input: CspUpsertPorterPositionInput,
  ) {
    return this.porters.upsertPosition(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspPorterAssignmentView, { name: 'cspCreatePorterAssignment' })
  cspCreatePorterAssignment(
    @CurrentUser() user: User,
    @Args('input') input: CspCreatePorterAssignmentInput,
  ) {
    return this.assignments.create(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspPorterAssignmentView, { name: 'cspEndPorterAssignment' })
  cspEndPorterAssignment(
    @CurrentUser() user: User,
    @Args('input') input: CspEndPorterAssignmentInput,
  ) {
    return this.assignments.end(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspPorterAssignmentView, { name: 'cspReplacePorterAssignment' })
  cspReplacePorterAssignment(
    @CurrentUser() user: User,
    @Args('input') input: CspReplacePorterAssignmentInput,
  ) {
    return this.assignments.replace(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspPorterWorkCalendarView, { name: 'cspUpsertPorterWorkCalendar' })
  cspUpsertPorterWorkCalendar(
    @CurrentUser() user: User,
    @Args('input') input: CspUpsertPorterWorkCalendarInput,
  ) {
    return this.calendar.upsertCalendar(user.id, input);
  }

  @RequireApp('CSP_OPERATIONS')
  @Mutation(() => CspPorterWorkCalendarView, {
    name: 'cspUpsertPorterCalendarException',
    nullable: true,
  })
  cspUpsertPorterCalendarException(
    @CurrentUser() user: User,
    @Args('input') input: CspUpsertPorterCalendarExceptionInput,
  ) {
    return this.calendar.upsertException(user.id, input);
  }
}