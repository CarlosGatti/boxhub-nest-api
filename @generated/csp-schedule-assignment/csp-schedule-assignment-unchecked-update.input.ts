import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumCspAssignmentTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-assignment-type-field-update-operations.input';
import { CspScheduleAbsenceUncheckedUpdateManyWithoutAssignmentNestedInput } from '../csp-schedule-absence/csp-schedule-absence-unchecked-update-many-without-assignment-nested.input';
import { CspScheduleReplacementUncheckedUpdateManyWithoutOriginalAssignmentNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-update-many-without-original-assignment-nested.input';

@InputType()
export class CspScheduleAssignmentUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    revisionId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    employeeId?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    operationalDate?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    startsAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    endsAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    postId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    shiftTemplateId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspAssignmentTypeFieldUpdateOperationsInput, {nullable:true})
    assignmentType?: EnumCspAssignmentTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    scheduleCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleAbsenceUncheckedUpdateManyWithoutAssignmentNestedInput, {nullable:true})
    absences?: CspScheduleAbsenceUncheckedUpdateManyWithoutAssignmentNestedInput;

    @Field(() => CspScheduleReplacementUncheckedUpdateManyWithoutOriginalAssignmentNestedInput, {nullable:true})
    replacementsAsOriginal?: CspScheduleReplacementUncheckedUpdateManyWithoutOriginalAssignmentNestedInput;
}
