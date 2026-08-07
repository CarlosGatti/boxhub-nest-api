import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { BillingPlanCountOrderByAggregateInput } from './billing-plan-count-order-by-aggregate.input';
import { BillingPlanAvgOrderByAggregateInput } from './billing-plan-avg-order-by-aggregate.input';
import { BillingPlanMaxOrderByAggregateInput } from './billing-plan-max-order-by-aggregate.input';
import { BillingPlanMinOrderByAggregateInput } from './billing-plan-min-order-by-aggregate.input';
import { BillingPlanSumOrderByAggregateInput } from './billing-plan-sum-order-by-aggregate.input';

@InputType()
export class BillingPlanOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    appId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    stripePriceId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    stripeProductId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    interval?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    amountCents?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    currency?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => BillingPlanCountOrderByAggregateInput, {nullable:true})
    _count?: BillingPlanCountOrderByAggregateInput;

    @Field(() => BillingPlanAvgOrderByAggregateInput, {nullable:true})
    _avg?: BillingPlanAvgOrderByAggregateInput;

    @Field(() => BillingPlanMaxOrderByAggregateInput, {nullable:true})
    _max?: BillingPlanMaxOrderByAggregateInput;

    @Field(() => BillingPlanMinOrderByAggregateInput, {nullable:true})
    _min?: BillingPlanMinOrderByAggregateInput;

    @Field(() => BillingPlanSumOrderByAggregateInput, {nullable:true})
    _sum?: BillingPlanSumOrderByAggregateInput;
}
