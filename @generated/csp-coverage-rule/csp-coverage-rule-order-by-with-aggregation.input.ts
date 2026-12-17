import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspCoverageRuleCountOrderByAggregateInput } from './csp-coverage-rule-count-order-by-aggregate.input';
import { CspCoverageRuleAvgOrderByAggregateInput } from './csp-coverage-rule-avg-order-by-aggregate.input';
import { CspCoverageRuleMaxOrderByAggregateInput } from './csp-coverage-rule-max-order-by-aggregate.input';
import { CspCoverageRuleMinOrderByAggregateInput } from './csp-coverage-rule-min-order-by-aggregate.input';
import { CspCoverageRuleSumOrderByAggregateInput } from './csp-coverage-rule-sum-order-by-aggregate.input';

@InputType()
export class CspCoverageRuleOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    postId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    shiftTemplateId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    weekday?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    requiredCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveFrom?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    effectiveTo?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    needsReview?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;

    @Field(() => CspCoverageRuleCountOrderByAggregateInput, {nullable:true})
    _count?: CspCoverageRuleCountOrderByAggregateInput;

    @Field(() => CspCoverageRuleAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspCoverageRuleAvgOrderByAggregateInput;

    @Field(() => CspCoverageRuleMaxOrderByAggregateInput, {nullable:true})
    _max?: CspCoverageRuleMaxOrderByAggregateInput;

    @Field(() => CspCoverageRuleMinOrderByAggregateInput, {nullable:true})
    _min?: CspCoverageRuleMinOrderByAggregateInput;

    @Field(() => CspCoverageRuleSumOrderByAggregateInput, {nullable:true})
    _sum?: CspCoverageRuleSumOrderByAggregateInput;
}
