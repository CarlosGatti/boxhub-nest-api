import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutCoverageRulesNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-coverage-rules-nested.input';
import { CspSchedulePostUpdateOneRequiredWithoutCoverageRulesNestedInput } from '../csp-schedule-post/csp-schedule-post-update-one-required-without-coverage-rules-nested.input';
import { CspScheduleShiftTemplateUpdateOneRequiredWithoutCoverageRulesNestedInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-update-one-required-without-coverage-rules-nested.input';

@InputType()
export class CspCoverageRuleUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    weekday?: NullableIntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    requiredCount?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    effectiveFrom?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    needsReview?: BoolFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    version?: IntFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneRequiredWithoutCoverageRulesNestedInput, {nullable:true})
    unit?: CspScheduleUnitUpdateOneRequiredWithoutCoverageRulesNestedInput;

    @Field(() => CspSchedulePostUpdateOneRequiredWithoutCoverageRulesNestedInput, {nullable:true})
    post?: CspSchedulePostUpdateOneRequiredWithoutCoverageRulesNestedInput;

    @Field(() => CspScheduleShiftTemplateUpdateOneRequiredWithoutCoverageRulesNestedInput, {nullable:true})
    shiftTemplate?: CspScheduleShiftTemplateUpdateOneRequiredWithoutCoverageRulesNestedInput;
}
