import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutScheduleCodesNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-schedule-codes-nested.input';

@InputType()
export class CspScheduleCodeUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    countsAsWork?: BoolFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    needsReview?: BoolFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneRequiredWithoutScheduleCodesNestedInput, {nullable:true})
    unit?: CspScheduleUnitUpdateOneRequiredWithoutScheduleCodesNestedInput;
}
