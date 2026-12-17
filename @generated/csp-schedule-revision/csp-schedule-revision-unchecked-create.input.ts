import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from '../prisma/csp-schedule-revision-status.enum';
import { CspScheduleRevisionUncheckedCreateNestedManyWithoutParentRevisionInput } from './csp-schedule-revision-unchecked-create-nested-many-without-parent-revision.input';
import { CspScheduleAssignmentUncheckedCreateNestedManyWithoutRevisionInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-create-nested-many-without-revision.input';
import { CspScheduleAbsenceUncheckedCreateNestedManyWithoutRevisionInput } from '../csp-schedule-absence/csp-schedule-absence-unchecked-create-nested-many-without-revision.input';
import { CspScheduleReplacementUncheckedCreateNestedManyWithoutRevisionInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-create-nested-many-without-revision.input';
import { CspScheduleAuditEventUncheckedCreateNestedManyWithoutRevisionInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-unchecked-create-nested-many-without-revision.input';
import { CspScheduleMonthUncheckedCreateNestedOneWithoutPublishedRevisionInput } from '../csp-schedule-month/csp-schedule-month-unchecked-create-nested-one-without-published-revision.input';
import { CspScheduleIdempotencyUncheckedCreateNestedManyWithoutRevisionInput } from '../csp-schedule-idempotency/csp-schedule-idempotency-unchecked-create-nested-many-without-revision.input';

@InputType()
export class CspScheduleRevisionUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    scheduleMonthId!: string;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => CspScheduleRevisionStatus, {nullable:false})
    status!: keyof typeof CspScheduleRevisionStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => String, {nullable:true})
    publishReason?: string;

    @Field(() => String, {nullable:true})
    parentRevisionId?: string;

    @Field(() => String, {nullable:true})
    correctionNote?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspScheduleRevisionUncheckedCreateNestedManyWithoutParentRevisionInput, {nullable:true})
    childRevisions?: CspScheduleRevisionUncheckedCreateNestedManyWithoutParentRevisionInput;

    @Field(() => CspScheduleAssignmentUncheckedCreateNestedManyWithoutRevisionInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleAbsenceUncheckedCreateNestedManyWithoutRevisionInput, {nullable:true})
    absences?: CspScheduleAbsenceUncheckedCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleReplacementUncheckedCreateNestedManyWithoutRevisionInput, {nullable:true})
    replacements?: CspScheduleReplacementUncheckedCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleAuditEventUncheckedCreateNestedManyWithoutRevisionInput, {nullable:true})
    auditEvents?: CspScheduleAuditEventUncheckedCreateNestedManyWithoutRevisionInput;

    @Field(() => CspScheduleMonthUncheckedCreateNestedOneWithoutPublishedRevisionInput, {nullable:true})
    publishedForMonth?: CspScheduleMonthUncheckedCreateNestedOneWithoutPublishedRevisionInput;

    @Field(() => CspScheduleIdempotencyUncheckedCreateNestedManyWithoutRevisionInput, {nullable:true})
    idempotencyKeys?: CspScheduleIdempotencyUncheckedCreateNestedManyWithoutRevisionInput;
}
