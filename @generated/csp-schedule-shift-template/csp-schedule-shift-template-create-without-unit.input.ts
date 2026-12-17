import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspCoverageRuleCreateNestedManyWithoutShiftTemplateInput } from '../csp-coverage-rule/csp-coverage-rule-create-nested-many-without-shift-template.input';
import { CspScheduleAssignmentCreateNestedManyWithoutShiftTemplateInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-many-without-shift-template.input';

@InputType()
export class CspScheduleShiftTemplateCreateWithoutUnitInput {

    @Field(() => String, {nullable:true})
    id?: string;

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

    @Field(() => CspCoverageRuleCreateNestedManyWithoutShiftTemplateInput, {nullable:true})
    coverageRules?: CspCoverageRuleCreateNestedManyWithoutShiftTemplateInput;

    @Field(() => CspScheduleAssignmentCreateNestedManyWithoutShiftTemplateInput, {nullable:true})
    assignments?: CspScheduleAssignmentCreateNestedManyWithoutShiftTemplateInput;
}
