import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { BillingSubscriptionCountOrderByAggregateInput } from './billing-subscription-count-order-by-aggregate.input';
import { BillingSubscriptionAvgOrderByAggregateInput } from './billing-subscription-avg-order-by-aggregate.input';
import { BillingSubscriptionMaxOrderByAggregateInput } from './billing-subscription-max-order-by-aggregate.input';
import { BillingSubscriptionMinOrderByAggregateInput } from './billing-subscription-min-order-by-aggregate.input';
import { BillingSubscriptionSumOrderByAggregateInput } from './billing-subscription-sum-order-by-aggregate.input';

@InputType()
export class BillingSubscriptionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    appId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    planId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    externalCustomerId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    externalSubscriptionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    currentPeriodStart?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    currentPeriodEnd?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    cancelAtPeriodEnd?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    canceledAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    metadata?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => BillingSubscriptionCountOrderByAggregateInput, {nullable:true})
    _count?: BillingSubscriptionCountOrderByAggregateInput;

    @Field(() => BillingSubscriptionAvgOrderByAggregateInput, {nullable:true})
    _avg?: BillingSubscriptionAvgOrderByAggregateInput;

    @Field(() => BillingSubscriptionMaxOrderByAggregateInput, {nullable:true})
    _max?: BillingSubscriptionMaxOrderByAggregateInput;

    @Field(() => BillingSubscriptionMinOrderByAggregateInput, {nullable:true})
    _min?: BillingSubscriptionMinOrderByAggregateInput;

    @Field(() => BillingSubscriptionSumOrderByAggregateInput, {nullable:true})
    _sum?: BillingSubscriptionSumOrderByAggregateInput;
}
