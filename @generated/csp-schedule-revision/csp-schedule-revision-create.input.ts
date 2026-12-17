import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from '../prisma/csp-schedule-revision-status.enum';
import { CspScheduleMonthCreateNestedOneWithoutRevisionsInput } from '../csp-schedule-month/csp-schedule-month-create-nested-one-without-revisions.input';
import { UserCreateNestedOneWithoutCspScheduleRevisionsAuthoredInput } from '../user/user-create-nested-one-without-csp-schedule-revisions-authored.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateNestedOneWithoutChildRevisionsInput } from './csp-schedule-revision-create-nested-one-without-child-revisions.input';
import { CspScheduleRevisionCreateNestedManyWithoutParentRevisionInput } from './csp-schedule-revision-create-nested-many-without-parent-revision.input';
import { CspScheduleAssignmentCreateNestedManyWithoutRevisionInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-many-without-revision.input';
import { CspScheduleAbsenceCreateNestedManyWithoutRevisionInput } from '../csp-schedule-absence/csp-schedule-absence-create-nested-many-without-revision.input';
import { CspScheduleReplacementCreateNestedManyWithoutRevisionInput } from '../csp-schedule-replacement/csp-schedule-replacement-create-nested-many-without-revision.input';
import { CspScheduleAuditEventCreateNestedManyWithoutRevisionInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-create-nested-many-without-revision.input';
import { CspScheduleMonthCreateNestedOneWithoutPublishedRevisionInput } from '../csp-schedule-month/csp-schedule-month-create-nested-one-without-published-revision.input';
import { CspScheduleIdempotencyCreateNestedManyWithoutRevisionInput } from '../csp-schedule-idempotency/csp-schedule-idempotency-create-nested-many-without-revision.input';

@InputType()
export class CspScheduleRevisionCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => CspScheduleRevisionStatus, {nullable:false})
    status!: keyof typeof CspScheduleRevisionStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => String, {nullable:true})
    publishReason?: string;

    @Field(() => String, {nullable:true})
    correctionNote?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspScheduleMonthCreateNestedOneWithoutRevisionsInput, {nullable:false})
    scheduleMonth!: CspScheduleMonthCreateNestedOneWithoutRevisionsInput;

    @Field(() => UserCreateNestedOneWithoutCspScheduleRevisionsAuthoredInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspScheduleRevisionsAuthoredInput)
    createdBy!: UserCreateNestedOneWithoutCspScheduleRevisionsAuthoredInput;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutChildRevisionsInput, {nullable:true})
    parentRevision?: CspScheduleRevisionCreateNestedOneWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionCreateNestedManyWithoutParentRevisionInput, {nullable:true})
    childRevisions?: CspScheduleRevisionCreateNestedManyWithoutParentRevisionInput;

    @Field(() => CspScheduleAssignmentCreateNestedManyWithoutRevisionInput, {nullable:true})
    assignments?: CspScheduleAssignmentCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleAbsenceCreateNestedManyWithoutRevisionInput, {nullable:true})
    absences?: CspScheduleAbsenceCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleReplacementCreateNestedManyWithoutRevisionInput, {nullable:true})
    replacements?: CspScheduleReplacementCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleAuditEventCreateNestedManyWithoutRevisionInput, {nullable:true})
    auditEvents?: CspScheduleAuditEventCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleMonthCreateNestedOneWithoutPublishedRevisionInput, {nullable:true})
    publishedForMonth?: CspScheduleMonthCreateNestedOneWithoutPublishedRevisionInput;

    @Field(() => CspScheduleIdempotencyCreateNestedManyWithoutRevisionInput, {nullable:true})
    idempotencyKeys?: CspScheduleIdempotencyCreateNestedManyWithoutRevisionInput;
}
