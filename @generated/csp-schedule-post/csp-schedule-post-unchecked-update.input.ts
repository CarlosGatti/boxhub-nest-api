import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { CspCoverageRuleUncheckedUpdateManyWithoutPostNestedInput } from '../csp-coverage-rule/csp-coverage-rule-unchecked-update-many-without-post-nested.input';
import { CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-update-many-without-post-nested.input';

@InputType()
export class CspSchedulePostUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => CspCoverageRuleUncheckedUpdateManyWithoutPostNestedInput, {nullable:true})
    coverageRules?: CspCoverageRuleUncheckedUpdateManyWithoutPostNestedInput;

    @Field(() => CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput;
}
