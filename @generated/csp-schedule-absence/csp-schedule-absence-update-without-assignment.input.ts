import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspAbsenceTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-absence-type-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspScheduleRevisionUpdateOneRequiredWithoutAbsencesNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-required-without-absences-nested.input';
import { CspScheduleReplacementUpdateManyWithoutAbsenceNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-update-many-without-absence-nested.input';

@InputType()
export class CspScheduleAbsenceUpdateWithoutAssignmentInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspAbsenceTypeFieldUpdateOperationsInput, {nullable:true})
    absenceType?: EnumCspAbsenceTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUpdateOneRequiredWithoutAbsencesNestedInput, {nullable:true})
    revision?: CspScheduleRevisionUpdateOneRequiredWithoutAbsencesNestedInput;

    @Field(() => CspScheduleReplacementUpdateManyWithoutAbsenceNestedInput, {nullable:true})
    replacements?: CspScheduleReplacementUpdateManyWithoutAbsenceNestedInput;
}
