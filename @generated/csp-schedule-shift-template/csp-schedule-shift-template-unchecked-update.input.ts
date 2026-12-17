import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { CspCoverageRuleUncheckedUpdateManyWithoutShiftTemplateNestedInput } from '../csp-coverage-rule/csp-coverage-rule-unchecked-update-many-without-shift-template-nested.input';
import { CspScheduleAssignmentUncheckedUpdateManyWithoutShiftTemplateNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-update-many-without-shift-template-nested.input';

@InputType()
export class CspScheduleShiftTemplateUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    startTimeLocal?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    endTimeLocal?: StringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    crossesMidnight?: BoolFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    sortOrder?: IntFieldUpdateOperationsInput;

    @Field(() => CspCoverageRuleUncheckedUpdateManyWithoutShiftTemplateNestedInput, {nullable:true})
    coverageRules?: CspCoverageRuleUncheckedUpdateManyWithoutShiftTemplateNestedInput;

    @Field(() => CspScheduleAssignmentUncheckedUpdateManyWithoutShiftTemplateNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedUpdateManyWithoutShiftTemplateNestedInput;
}
