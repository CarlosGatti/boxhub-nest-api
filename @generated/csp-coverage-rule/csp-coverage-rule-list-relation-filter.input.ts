import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleWhereInput } from './csp-coverage-rule-where.input';

@InputType()
export class CspCoverageRuleListRelationFilter {

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    every?: CspCoverageRuleWhereInput;

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    some?: CspCoverageRuleWhereInput;

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    none?: CspCoverageRuleWhereInput;
}
