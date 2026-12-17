import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumCspScheduleRevisionStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-schedule-revision-status-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleMonthUpdateOneRequiredWithoutRevisionsNestedInput } from '../csp-schedule-month/csp-schedule-month-update-one-required-without-revisions-nested.input';
import { UserUpdateOneRequiredWithoutCspScheduleRevisionsAuthoredNestedInput } from '../user/user-update-one-required-without-csp-schedule-revisions-authored-nested.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateOneWithoutChildRevisionsNestedInput } from './csp-schedule-revision-update-one-without-child-revisions-nested.input';
import { CspScheduleRevisionUpdateManyWithoutParentRevisionNestedInput } from './csp-schedule-revision-update-many-without-parent-revision-nested.input';
import { CspScheduleAssignmentUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-update-many-without-revision-nested.input';
import { CspScheduleAbsenceUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-absence/csp-schedule-absence-update-many-without-revision-nested.input';
import { CspScheduleReplacementUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-update-many-without-revision-nested.input';
import { CspScheduleAuditEventUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-update-many-without-revision-nested.input';
import { CspScheduleMonthUpdateOneWithoutPublishedRevisionNestedInput } from '../csp-schedule-month/csp-schedule-month-update-one-without-published-revision-nested.input';
import { CspScheduleIdempotencyUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-idempotency/csp-schedule-idempotency-update-many-without-revision-nested.input';

@InputType()
export class CspScheduleRevisionUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    version?: IntFieldUpdateOperationsInput;

    @Field(() => EnumCspScheduleRevisionStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumCspScheduleRevisionStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    lockVersion?: IntFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    publishReason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    correctionNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleMonthUpdateOneRequiredWithoutRevisionsNestedInput, {nullable:true})
    scheduleMonth?: CspScheduleMonthUpdateOneRequiredWithoutRevisionsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspScheduleRevisionsAuthoredNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspScheduleRevisionsAuthoredNestedInput)
    createdBy?: UserUpdateOneRequiredWithoutCspScheduleRevisionsAuthoredNestedInput;

    @Field(() => CspScheduleRevisionUpdateOneWithoutChildRevisionsNestedInput, {nullable:true})
    parentRevision?: CspScheduleRevisionUpdateOneWithoutChildRevisionsNestedInput;

    @Field(() => CspScheduleRevisionUpdateManyWithoutParentRevisionNestedInput, {nullable:true})
    childRevisions?: CspScheduleRevisionUpdateManyWithoutParentRevisionNestedInput;

    @Field(() => CspScheduleAssignmentUpdateManyWithoutRevisionNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleAbsenceUpdateManyWithoutRevisionNestedInput, {nullable:true})
    absences?: CspScheduleAbsenceUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleReplacementUpdateManyWithoutRevisionNestedInput, {nullable:true})
    replacements?: CspScheduleReplacementUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleAuditEventUpdateManyWithoutRevisionNestedInput, {nullable:true})
    auditEvents?: CspScheduleAuditEventUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleMonthUpdateOneWithoutPublishedRevisionNestedInput, {nullable:true})
    publishedForMonth?: CspScheduleMonthUpdateOneWithoutPublishedRevisionNestedInput;

    @Field(() => CspScheduleIdempotencyUpdateManyWithoutRevisionNestedInput, {nullable:true})
    idempotencyKeys?: CspScheduleIdempotencyUpdateManyWithoutRevisionNestedInput;
}
