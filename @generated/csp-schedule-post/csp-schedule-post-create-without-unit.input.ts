import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateNestedManyWithoutPostInput } from '../csp-coverage-rule/csp-coverage-rule-create-nested-many-without-post.input';
import { CspScheduleAssignmentCreateNestedManyWithoutPostInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-many-without-post.input';

@InputType()
export class CspSchedulePostCreateWithoutUnitInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspCoverageRuleCreateNestedManyWithoutPostInput, {nullable:true})
    coverageRules?: CspCoverageRuleCreateNestedManyWithoutPostInput;

    @Field(() => CspScheduleAssignmentCreateNestedManyWithoutPostInput, {nullable:true})
    assignments?: CspScheduleAssignmentCreateNestedManyWithoutPostInput;
}
