import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspCoverageRuleUncheckedCreateNestedManyWithoutShiftTemplateInput } from '../csp-coverage-rule/csp-coverage-rule-unchecked-create-nested-many-without-shift-template.input';
import { CspScheduleAssignmentUncheckedCreateNestedManyWithoutShiftTemplateInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-create-nested-many-without-shift-template.input';

@InputType()
export class CspScheduleShiftTemplateUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:false})
    startTimeLocal!: string;

    @Field(() => String, {nullable:false})
    endTimeLocal!: string;

    @Field(() => Boolean, {nullable:true})
    crossesMidnight?: boolean;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => CspCoverageRuleUncheckedCreateNestedManyWithoutShiftTemplateInput, {nullable:true})
    coverageRules?: CspCoverageRuleUncheckedCreateNestedManyWithoutShiftTemplateInput;

    @Field(() => CspScheduleAssignmentUncheckedCreateNestedManyWithoutShiftTemplateInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedCreateNestedManyWithoutShiftTemplateInput;
}
