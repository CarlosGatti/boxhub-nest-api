import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleUncheckedCreateNestedManyWithoutPostInput } from '../csp-coverage-rule/csp-coverage-rule-unchecked-create-nested-many-without-post.input';

@InputType()
export class CspSchedulePostUncheckedCreateWithoutAssignmentsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspCoverageRuleUncheckedCreateNestedManyWithoutPostInput, {nullable:true})
    coverageRules?: CspCoverageRuleUncheckedCreateNestedManyWithoutPostInput;
}
