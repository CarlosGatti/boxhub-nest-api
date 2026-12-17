import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspAbsenceTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-absence-type-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspScheduleAssignmentUpdateOneRequiredWithoutAbsencesNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-update-one-required-without-absences-nested.input';
import { CspScheduleReplacementUpdateManyWithoutAbsenceNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-update-many-without-absence-nested.input';

@InputType()
export class CspScheduleAbsenceUpdateWithoutRevisionInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspAbsenceTypeFieldUpdateOperationsInput, {nullable:true})
    absenceType?: EnumCspAbsenceTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleAssignmentUpdateOneRequiredWithoutAbsencesNestedInput, {nullable:true})
    assignment?: CspScheduleAssignmentUpdateOneRequiredWithoutAbsencesNestedInput;

    @Field(() => CspScheduleReplacementUpdateManyWithoutAbsenceNestedInput, {nullable:true})
    replacements?: CspScheduleReplacementUpdateManyWithoutAbsenceNestedInput;
}
