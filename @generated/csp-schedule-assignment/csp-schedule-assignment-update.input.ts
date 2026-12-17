import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { EnumCspAssignmentTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-assignment-type-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspScheduleRevisionUpdateOneRequiredWithoutAssignmentsNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-required-without-assignments-nested.input';
import { CspScheduleEmployeeUpdateOneRequiredWithoutAssignmentsNestedInput } from '../csp-schedule-employee/csp-schedule-employee-update-one-required-without-assignments-nested.input';
import { CspSchedulePostUpdateOneWithoutAssignmentsNestedInput } from '../csp-schedule-post/csp-schedule-post-update-one-without-assignments-nested.input';
import { CspScheduleShiftTemplateUpdateOneRequiredWithoutAssignmentsNestedInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-update-one-required-without-assignments-nested.input';
import { CspScheduleAbsenceUpdateManyWithoutAssignmentNestedInput } from '../csp-schedule-absence/csp-schedule-absence-update-many-without-assignment-nested.input';
import { CspScheduleReplacementUpdateManyWithoutOriginalAssignmentNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-update-many-without-original-assignment-nested.input';

@InputType()
export class CspScheduleAssignmentUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    operationalDate?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    startsAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    endsAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => EnumCspAssignmentTypeFieldUpdateOperationsInput, {nullable:true})
    assignmentType?: EnumCspAssignmentTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    scheduleCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUpdateOneRequiredWithoutAssignmentsNestedInput, {nullable:true})
    revision?: CspScheduleRevisionUpdateOneRequiredWithoutAssignmentsNestedInput;

    @Field(() => CspScheduleEmployeeUpdateOneRequiredWithoutAssignmentsNestedInput, {nullable:true})
    employee?: CspScheduleEmployeeUpdateOneRequiredWithoutAssignmentsNestedInput;

    @Field(() => CspSchedulePostUpdateOneWithoutAssignmentsNestedInput, {nullable:true})
    post?: CspSchedulePostUpdateOneWithoutAssignmentsNestedInput;

    @Field(() => CspScheduleShiftTemplateUpdateOneRequiredWithoutAssignmentsNestedInput, {nullable:true})
    shiftTemplate?: CspScheduleShiftTemplateUpdateOneRequiredWithoutAssignmentsNestedInput;

    @Field(() => CspScheduleAbsenceUpdateManyWithoutAssignmentNestedInput, {nullable:true})
    absences?: CspScheduleAbsenceUpdateManyWithoutAssignmentNestedInput;

    @Field(() => CspScheduleReplacementUpdateManyWithoutOriginalAssignmentNestedInput, {nullable:true})
    replacementsAsOriginal?: CspScheduleReplacementUpdateManyWithoutOriginalAssignmentNestedInput;
}
