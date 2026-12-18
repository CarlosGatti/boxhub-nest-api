import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import GraphQLJSON from 'graphql-type-json';
import {
  CspAbsenceType,
  CspAssignmentType,
  CspScheduleRevisionStatus,
  CspScheduleUnitRole,
} from '../csp-schedule-graphql.enums';

@ObjectType()
export class CspUnitContextView {
  @Field(() => String)
  unitCode!: string;

  @Field(() => String)
  unitName!: string;

  @Field(() => String)
  timezone!: string;

  @Field(() => CspScheduleUnitRole)
  role!: CspScheduleUnitRole;

  @Field(() => ID, { nullable: true })
  employeeId?: string | null;

  @Field(() => Boolean)
  canEditSchedule!: boolean;

  @Field(() => Boolean)
  canViewDraft!: boolean;
}

@ObjectType()
export class CspEmployeeRef {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  employeeNumber!: string;

  @Field(() => String, { nullable: true })
  badgeId?: string | null;

  @Field(() => String)
  displayName!: string;

  @Field(() => ID, { nullable: true })
  teamId?: string | null;
}

@ObjectType()
export class CspAssignmentView {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  employeeId!: string;

  @Field(() => Date)
  operationalDate!: Date;

  @Field(() => Date)
  startsAt!: Date;

  @Field(() => Date)
  endsAt!: Date;

  @Field(() => ID, { nullable: true })
  postId?: string | null;

  @Field(() => ID)
  shiftTemplateId!: string;

  @Field(() => String, { nullable: true })
  shiftCode?: string | null;

  @Field(() => String, { nullable: true })
  shiftLabel?: string | null;

  @Field(() => String, { nullable: true })
  postCode?: string | null;

  @Field(() => String, { nullable: true })
  postLabel?: string | null;

  @Field(() => String, { nullable: true })
  employeeNumber?: string | null;

  @Field(() => String, { nullable: true })
  employeeDisplayName?: string | null;

  @Field(() => CspAssignmentType)
  assignmentType!: CspAssignmentType;

  @Field(() => String, { nullable: true })
  scheduleCode?: string | null;

  @Field(() => Boolean)
  absent!: boolean;

  @Field(() => ID, { nullable: true })
  absenceId?: string | null;

  @Field(() => CspAbsenceType, { nullable: true })
  absenceType?: CspAbsenceType | null;

  @Field(() => Boolean)
  isReplacementCover!: boolean;

  @Field(() => ID, { nullable: true })
  replacementCoverEmployeeId?: string | null;

  @Field(() => String, { nullable: true })
  replacementCoverDisplayName?: string | null;

  @Field(() => String, { nullable: true })
  replacementCoverEmployeeNumber?: string | null;

  @Field(() => String, { nullable: true })
  replacementNote?: string | null;
}

@ObjectType()
export class CspScheduleRevisionView {
  @Field(() => ID)
  id!: string;

  @Field(() => Int)
  version!: number;

  @Field(() => CspScheduleRevisionStatus)
  status!: CspScheduleRevisionStatus;

  @Field(() => Int)
  lockVersion!: number;

  @Field(() => Date, { nullable: true })
  publishedAt?: Date | null;
}

@ObjectType()
export class CspMyScheduleResult {
  @Field(() => CspScheduleRevisionView)
  revision!: CspScheduleRevisionView;

  @Field(() => [CspAssignmentView])
  assignments!: CspAssignmentView[];

  @Field(() => GraphQLJSON, { nullable: true })
  changesSinceLastPublish?: unknown;
}

@ObjectType()
export class CspScheduleMonthCell {
  @Field(() => Int)
  day!: number;

  @Field(() => [CspAssignmentView])
  assignments!: CspAssignmentView[];
}

@ObjectType()
export class CspScheduleMonthRow {
  @Field(() => CspEmployeeRef)
  employee!: CspEmployeeRef;

  @Field(() => [CspScheduleMonthCell])
  days!: CspScheduleMonthCell[];
}

@ObjectType()
export class CspCallOffTrackerEntry {
  @Field(() => ID)
  absenceId!: string;

  @Field(() => ID)
  assignmentId!: string;

  @Field(() => ID)
  employeeId!: string;

  @Field(() => String)
  employeeNumber!: string;

  @Field(() => String)
  displayName!: string;

  @Field(() => String, { nullable: true })
  badgeId?: string | null;

  @Field(() => String, { nullable: true })
  areaLabel?: string | null;

  @Field(() => String, { nullable: true })
  scheduleCode?: string | null;

  @Field(() => String, { nullable: true })
  daysOffPattern?: string | null;

  @Field(() => Int)
  monthlyTotal!: number;

  @Field(() => CspAbsenceType)
  absenceType!: CspAbsenceType;

  @Field(() => String, { nullable: true })
  note?: string | null;

  @Field(() => Boolean)
  covered!: boolean;

  @Field(() => ID, { nullable: true })
  coverEmployeeId?: string | null;

  @Field(() => String, { nullable: true })
  coverDisplayName?: string | null;

  @Field(() => String, { nullable: true })
  coverEmployeeNumber?: string | null;

  @Field(() => String, { nullable: true })
  coverNote?: string | null;
}

@ObjectType()
export class CspCallOffTrackerDay {
  @Field(() => Int)
  day!: number;

  @Field(() => [CspCallOffTrackerEntry])
  entries!: CspCallOffTrackerEntry[];
}

@ObjectType()
export class CspCallOffsTrackerView {
  @Field(() => Int)
  year!: number;

  @Field(() => Int)
  month!: number;

  @Field(() => CspScheduleRevisionView)
  revision!: CspScheduleRevisionView;

  @Field(() => [CspCallOffTrackerDay])
  days!: CspCallOffTrackerDay[];
}

@ObjectType()
export class CspScheduleMonthView {
  @Field(() => Int)
  year!: number;

  @Field(() => Int)
  month!: number;

  @Field(() => CspScheduleRevisionView)
  revision!: CspScheduleRevisionView;

  @Field(() => [CspScheduleMonthRow])
  rows!: CspScheduleMonthRow[];
}

@ObjectType()
export class CspDailyRosterShift {
  @Field(() => ID)
  shiftTemplateId!: string;

  @Field(() => String)
  shiftCode!: string;

  @Field(() => [CspAssignmentView])
  assignments!: CspAssignmentView[];

  @Field(() => Int)
  shortageCount!: number;
}

@ObjectType()
export class CspDailyRosterView {
  @Field(() => Date)
  operationalDate!: Date;

  @Field(() => CspScheduleRevisionView)
  revision!: CspScheduleRevisionView;

  @Field(() => [CspDailyRosterShift])
  shifts!: CspDailyRosterShift[];
}

@ObjectType()
export class CspCoverageCellView {
  @Field(() => String)
  operationalDateKey!: string;

  @Field(() => ID)
  shiftTemplateId!: string;

  @Field(() => ID)
  postId!: string;

  @Field(() => Int)
  required!: number;

  @Field(() => Int)
  filled!: number;

  @Field(() => Int)
  pending!: number;

  @Field(() => Int)
  surplus!: number;

  @Field(() => Boolean)
  needsReview!: boolean;

  @Field(() => [ID])
  assignmentIds!: string[];
}

@ObjectType()
export class CspCoverageView {
  @Field(() => CspScheduleRevisionView)
  revision!: CspScheduleRevisionView;

  @Field(() => [CspCoverageCellView])
  cells!: CspCoverageCellView[];
}

@ObjectType()
export class CspBatchEditResult {
  @Field(() => Int)
  lockVersion!: number;

  @Field(() => Int)
  updatedCount!: number;

  @Field(() => [String])
  conflicts!: string[];
}

@ObjectType()
export class CspPublishResult {
  @Field(() => ID)
  publishedRevisionId!: string;

  @Field(() => Int)
  version!: number;
}

@ObjectType()
export class CspRevisionCompareView {
  @Field(() => ID)
  fromRevisionId!: string;

  @Field(() => ID)
  toRevisionId!: string;

  @Field(() => GraphQLJSON)
  diff!: unknown;
}

@ObjectType()
export class CspPreviewMonthResult {
  @Field(() => Int)
  year!: number;

  @Field(() => Int)
  month!: number;

  @Field(() => Int)
  dayCount!: number;

  @Field(() => GraphQLJSON)
  pendingPatternGaps!: unknown;

  @Field(() => GraphQLJSON)
  preview!: unknown;
}

@ObjectType()
export class CspCreateDraftResult {
  @Field(() => ID)
  revisionId!: string;

  @Field(() => Int)
  version!: number;

  @Field(() => Int)
  lockVersion!: number;
}

@ObjectType()
export class CspRemoveAbsenceResult {
  @Field(() => ID)
  absenceId!: string;

  @Field(() => ID)
  assignmentId!: string;

  @Field(() => Int)
  lockVersion!: number;

  @Field(() => Int)
  removedCoverCount!: number;
}