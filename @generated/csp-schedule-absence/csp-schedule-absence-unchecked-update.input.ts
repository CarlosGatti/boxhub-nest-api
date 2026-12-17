import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspAbsenceTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-absence-type-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspScheduleReplacementUncheckedUpdateManyWithoutAbsenceNestedInput } from '../csp-schedule-replacement/csp-schedule-replacement-unchecked-update-many-without-absence-nested.input';

@InputType()
export class CspScheduleAbsenceUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    revisionId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    assignmentId?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspAbsenceTypeFieldUpdateOperationsInput, {nullable:true})
    absenceType?: EnumCspAbsenceTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleReplacementUncheckedUpdateManyWithoutAbsenceNestedInput, {nullable:true})
    replacements?: CspScheduleReplacementUncheckedUpdateManyWithoutAbsenceNestedInput;
}
