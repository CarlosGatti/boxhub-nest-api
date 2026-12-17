import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { CspCoverageRuleUpdateManyWithoutPostNestedInput } from '../csp-coverage-rule/csp-coverage-rule-update-many-without-post-nested.input';
import { CspScheduleAssignmentUpdateManyWithoutPostNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-update-many-without-post-nested.input';

@InputType()
export class CspSchedulePostUpdateWithoutUnitInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => CspCoverageRuleUpdateManyWithoutPostNestedInput, {nullable:true})
    coverageRules?: CspCoverageRuleUpdateManyWithoutPostNestedInput;

    @Field(() => CspScheduleAssignmentUpdateManyWithoutPostNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUpdateManyWithoutPostNestedInput;
}
