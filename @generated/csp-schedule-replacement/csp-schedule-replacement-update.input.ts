import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspScheduleRevisionUpdateOneRequiredWithoutReplacementsNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-required-without-replacements-nested.input';
import { CspScheduleAbsenceUpdateOneRequiredWithoutReplacementsNestedInput } from '../csp-schedule-absence/csp-schedule-absence-update-one-required-without-replacements-nested.input';
import { CspScheduleAssignmentUpdateOneRequiredWithoutReplacementsAsOriginalNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-update-one-required-without-replacements-as-original-nested.input';
import { CspScheduleEmployeeUpdateOneRequiredWithoutReplacementsAsCoverNestedInput } from '../csp-schedule-employee/csp-schedule-employee-update-one-required-without-replacements-as-cover-nested.input';

@InputType()
export class CspScheduleReplacementUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    coverAssignmentId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUpdateOneRequiredWithoutReplacementsNestedInput, {nullable:true})
    revision?: CspScheduleRevisionUpdateOneRequiredWithoutReplacementsNestedInput;

    @Field(() => CspScheduleAbsenceUpdateOneRequiredWithoutReplacementsNestedInput, {nullable:true})
    absence?: CspScheduleAbsenceUpdateOneRequiredWithoutReplacementsNestedInput;

    @Field(() => CspScheduleAssignmentUpdateOneRequiredWithoutReplacementsAsOriginalNestedInput, {nullable:true})
    originalAssignment?: CspScheduleAssignmentUpdateOneRequiredWithoutReplacementsAsOriginalNestedInput;

    @Field(() => CspScheduleEmployeeUpdateOneRequiredWithoutReplacementsAsCoverNestedInput, {nullable:true})
    coverEmployee?: CspScheduleEmployeeUpdateOneRequiredWithoutReplacementsAsCoverNestedInput;
}
