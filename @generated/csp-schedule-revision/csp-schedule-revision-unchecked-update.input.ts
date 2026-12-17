import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumCspScheduleRevisionStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-schedule-revision-status-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleRevisionUncheckedUpdateManyWithoutParentRevisionNestedInput } from './csp-schedule-revision-unchecked-update-many-without-parent-revision-nested.input';
import { CspScheduleAssignmentUncheckedUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-update-many-without-revision-nested.input';
import { CspScheduleAbsenceUncheckedUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-absence/csp-schedule-absence-unchecked-update-many-without-revision-nested.input';
import { CspScheduleReplacementUncheckedUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-update-many-without-revision-nested.input';
import { CspScheduleAuditEventUncheckedUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-unchecked-update-many-without-revision-nested.input';
import { CspScheduleMonthUncheckedUpdateOneWithoutPublishedRevisionNestedInput } from '../csp-schedule-month/csp-schedule-month-unchecked-update-one-without-published-revision-nested.input';
import { CspScheduleIdempotencyUncheckedUpdateManyWithoutRevisionNestedInput } from '../csp-schedule-idempotency/csp-schedule-idempotency-unchecked-update-many-without-revision-nested.input';

@InputType()
export class CspScheduleRevisionUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    scheduleMonthId?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    version?: IntFieldUpdateOperationsInput;

    @Field(() => EnumCspScheduleRevisionStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumCspScheduleRevisionStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    lockVersion?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    createdByUserId?: IntFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    publishReason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    parentRevisionId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    correctionNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUncheckedUpdateManyWithoutParentRevisionNestedInput, {nullable:true})
    childRevisions?: CspScheduleRevisionUncheckedUpdateManyWithoutParentRevisionNestedInput;

    @Field(() => CspScheduleAssignmentUncheckedUpdateManyWithoutRevisionNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleAbsenceUncheckedUpdateManyWithoutRevisionNestedInput, {nullable:true})
    absences?: CspScheduleAbsenceUncheckedUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleReplacementUncheckedUpdateManyWithoutRevisionNestedInput, {nullable:true})
    replacements?: CspScheduleReplacementUncheckedUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleAuditEventUncheckedUpdateManyWithoutRevisionNestedInput, {nullable:true})
    auditEvents?: CspScheduleAuditEventUncheckedUpdateManyWithoutRevisionNestedInput;

    @Field(() => CspScheduleMonthUncheckedUpdateOneWithoutPublishedRevisionNestedInput, {nullable:true})
    publishedForMonth?: CspScheduleMonthUncheckedUpdateOneWithoutPublishedRevisionNestedInput;

    @Field(() => CspScheduleIdempotencyUncheckedUpdateManyWithoutRevisionNestedInput, {nullable:true})
    idempotencyKeys?: CspScheduleIdempotencyUncheckedUpdateManyWithoutRevisionNestedInput;
}
