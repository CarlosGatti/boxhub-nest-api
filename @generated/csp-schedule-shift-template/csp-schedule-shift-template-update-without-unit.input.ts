import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { CspCoverageRuleUpdateManyWithoutShiftTemplateNestedInput } from '../csp-coverage-rule/csp-coverage-rule-update-many-without-shift-template-nested.input';
import { CspScheduleAssignmentUpdateManyWithoutShiftTemplateNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-update-many-without-shift-template-nested.input';

@InputType()
export class CspScheduleShiftTemplateUpdateWithoutUnitInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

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

    @Field(() => CspCoverageRuleUpdateManyWithoutShiftTemplateNestedInput, {nullable:true})
    coverageRules?: CspCoverageRuleUpdateManyWithoutShiftTemplateNestedInput;

    @Field(() => CspScheduleAssignmentUpdateManyWithoutShiftTemplateNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUpdateManyWithoutShiftTemplateNestedInput;
}
