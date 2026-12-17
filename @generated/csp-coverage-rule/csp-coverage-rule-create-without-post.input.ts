import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutCoverageRulesInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-coverage-rules.input';
import { CspScheduleShiftTemplateCreateNestedOneWithoutCoverageRulesInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-create-nested-one-without-coverage-rules.input';

@InputType()
export class CspCoverageRuleCreateWithoutPostInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    weekday?: number;

    @Field(() => Int, {nullable:false})
    requiredCount!: number;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Boolean, {nullable:true})
    needsReview?: boolean;

    @Field(() => Int, {nullable:true})
    version?: number;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutCoverageRulesInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateCreateNestedOneWithoutCoverageRulesInput, {nullable:false})
    shiftTemplate!: CspScheduleShiftTemplateCreateNestedOneWithoutCoverageRulesInput;
}
