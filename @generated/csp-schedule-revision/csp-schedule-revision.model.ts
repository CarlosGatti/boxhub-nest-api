import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from '../prisma/csp-schedule-revision-status.enum';
import { CspScheduleMonth } from '../csp-schedule-month/csp-schedule-month.model';
import { User } from '../user/user.model';
import { CspScheduleAssignment } from '../csp-schedule-assignment/csp-schedule-assignment.model';
import { CspScheduleAbsence } from '../csp-schedule-absence/csp-schedule-absence.model';
import { CspScheduleReplacement } from '../csp-schedule-replacement/csp-schedule-replacement.model';
import { CspScheduleAuditEvent } from '../csp-schedule-audit-event/csp-schedule-audit-event.model';
import { CspScheduleIdempotency } from '../csp-schedule-idempotency/csp-schedule-idempotency.model';
import { CspScheduleRevisionCount } from './csp-schedule-revision-count.output';

@ObjectType()
export class CspScheduleRevision {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    scheduleMonthId!: string;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => CspScheduleRevisionStatus, {nullable:false})
    status!: keyof typeof CspScheduleRevisionStatus;

    @Field(() => Int, {nullable:false,defaultValue:0})
    lockVersion!: number;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

    @Field(() => Date, {nullable:true})
    publishedAt!: Date | null;

    @Field(() => String, {nullable:true})
    publishReason!: string | null;

    @Field(() => String, {nullable:true})
    parentRevisionId!: string | null;

    @Field(() => String, {nullable:true})
    correctionNote!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspScheduleMonth, {nullable:false})
    scheduleMonth?: CspScheduleMonth;

    @Field(() => User, {nullable:false})
    createdBy?: User;

    @Field(() => CspScheduleRevision, {nullable:true})
    parentRevision?: CspScheduleRevision | null;

    @Field(() => [CspScheduleRevision], {nullable:true})
    childRevisions?: Array<CspScheduleRevision>;

    @Field(() => [CspScheduleAssignment], {nullable:true})
    assignments?: Array<CspScheduleAssignment>;

    @Field(() => [CspScheduleAbsence], {nullable:true})
    absences?: Array<CspScheduleAbsence>;

    @Field(() => [CspScheduleReplacement], {nullable:true})
    replacements?: Array<CspScheduleReplacement>;

    @Field(() => [CspScheduleAuditEvent], {nullable:true})
    auditEvents?: Array<CspScheduleAuditEvent>;

    @Field(() => CspScheduleMonth, {nullable:true})
    publishedForMonth?: CspScheduleMonth | null;

    @Field(() => [CspScheduleIdempotency], {nullable:true})
    idempotencyKeys?: Array<CspScheduleIdempotency>;

    @Field(() => CspScheduleRevisionCount, {nullable:false})
    _count?: CspScheduleRevisionCount;
}
