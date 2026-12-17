import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleWhereInput } from './csp-coverage-rule-where.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleOrderByWithAggregationInput } from './csp-coverage-rule-order-by-with-aggregation.input';
import { CspCoverageRuleScalarFieldEnum } from './csp-coverage-rule-scalar-field.enum';
import { CspCoverageRuleScalarWhereWithAggregatesInput } from './csp-coverage-rule-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspCoverageRuleCountAggregateInput } from './csp-coverage-rule-count-aggregate.input';
import { CspCoverageRuleAvgAggregateInput } from './csp-coverage-rule-avg-aggregate.input';
import { CspCoverageRuleSumAggregateInput } from './csp-coverage-rule-sum-aggregate.input';
import { CspCoverageRuleMinAggregateInput } from './csp-coverage-rule-min-aggregate.input';
import { CspCoverageRuleMaxAggregateInput } from './csp-coverage-rule-max-aggregate.input';

@ArgsType()
export class CspCoverageRuleGroupByArgs {

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    @Type(() => CspCoverageRuleWhereInput)
    where?: CspCoverageRuleWhereInput;

    @Field(() => [CspCoverageRuleOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspCoverageRuleOrderByWithAggregationInput>;

    @Field(() => [CspCoverageRuleScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspCoverageRuleScalarFieldEnum>;

    @Field(() => CspCoverageRuleScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspCoverageRuleScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspCoverageRuleCountAggregateInput, {nullable:true})
    _count?: CspCoverageRuleCountAggregateInput;

    @Field(() => CspCoverageRuleAvgAggregateInput, {nullable:true})
    _avg?: CspCoverageRuleAvgAggregateInput;

    @Field(() => CspCoverageRuleSumAggregateInput, {nullable:true})
    _sum?: CspCoverageRuleSumAggregateInput;

    @Field(() => CspCoverageRuleMinAggregateInput, {nullable:true})
    _min?: CspCoverageRuleMinAggregateInput;

    @Field(() => CspCoverageRuleMaxAggregateInput, {nullable:true})
    _max?: CspCoverageRuleMaxAggregateInput;
}
