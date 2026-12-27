import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import {
  CspPorterAssignmentEventType,
  CspPorterAssignmentStatus,
  CspPorterCalendarExceptionType,
} from '../../csp-operations-graphql.enums';

@ObjectType()
export class CspPorterPositionView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  code!: string;

  @Field(() => String)
  label!: string;

  @Field(() => String, { nullable: true })
  description?: string | null;

  @Field(() => Int)
  maxActiveAssignments!: number;

  @Field(() => Boolean)
  active!: boolean;

  @Field(() => Int)
  activeAssignmentCount!: number;

  @Field(() => Int)
  vacantSlots!: number;
}

@ObjectType()
export class CspPorterAssignmentEventView {
  @Field(() => ID)
  id!: string;

  @Field(() => CspPorterAssignmentEventType)
  eventType!: CspPorterAssignmentEventType;

  @Field(() => CspPorterAssignmentStatus, { nullable: true })
  previousStatus?: CspPorterAssignmentStatus | null;

  @Field(() => CspPorterAssignmentStatus, { nullable: true })
  newStatus?: CspPorterAssignmentStatus | null;

  @Field(() => Date)
  occurredAt!: Date;

  @Field(() => String, { nullable: true })
  reason?: string | null;

  @Field(() => String, { nullable: true })
  administrativeNote?: string | null;
}

@ObjectType()
export class CspPorterAssignmentView {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  positionId!: string;

  @Field(() => String)
  positionCode!: string;

  @Field(() => String)
  positionLabel!: string;

  @Field(() => ID)
  inmateId!: string;

  @Field(() => String)
  inmateInstitutionalId!: string;

  @Field(() => String)
  inmateDisplayName!: string;

  @Field(() => CspPorterAssignmentStatus)
  status!: CspPorterAssignmentStatus;

  @Field(() => Int)
  lockVersion!: number;

  @Field(() => Date)
  voluntaryParticipationConfirmedAt!: Date;

  @Field(() => Date)
  assignedAt!: Date;

  @Field(() => Date, { nullable: true })
  endedAt?: Date | null;

  @Field(() => String, { nullable: true })
  endReason?: string | null;

  @Field(() => String, { nullable: true })
  administrativeNote?: string | null;

  @Field(() => Int)
  durationDays!: number;

  @Field(() => ID, { nullable: true })
  replacesAssignmentId?: string | null;

  @Field(() => [CspPorterAssignmentEventView])
  events!: CspPorterAssignmentEventView[];
}

@ObjectType()
export class CspPorterAssignmentListView {
  @Field(() => [CspPorterAssignmentView])
  items!: CspPorterAssignmentView[];

  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  skip!: number;

  @Field(() => Int)
  take!: number;
}

@ObjectType()
export class CspPorterMetricsView {
  @Field(() => Int)
  activeAssignments!: number;

  @Field(() => Int)
  vacantPositionSlots!: number;

  @Field(() => Int)
  historicalAssignments!: number;

  @Field(() => Int)
  voluntaryWithdrawals!: number;

  @Field(() => Int)
  disqualifications!: number;

  @Field(() => Int)
  completedAssignments!: number;

  @Field(() => Int)
  calendarExceptionCount!: number;
}

@ObjectType()
export class CspPorterCalendarExceptionView {
  @Field(() => ID)
  id!: string;

  @Field(() => Date)
  date!: Date;

  @Field(() => CspPorterCalendarExceptionType)
  exceptionType!: CspPorterCalendarExceptionType;

  @Field(() => String, { nullable: true })
  reason?: string | null;
}

@ObjectType()
export class CspPorterWorkCalendarView {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  label!: string;

  @Field(() => String)
  timezone!: string;

  @Field(() => GraphQLJSON)
  configuredWorkdays!: unknown;

  @Field(() => Boolean)
  active!: boolean;

  @Field(() => [CspPorterCalendarExceptionView])
  exceptions!: CspPorterCalendarExceptionView[];

  @Field(() => Boolean, { nullable: true })
  isWorkdayToday?: boolean | null;
}