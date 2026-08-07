import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { BillingCustomerCountOrderByAggregateInput } from './billing-customer-count-order-by-aggregate.input';
import { BillingCustomerAvgOrderByAggregateInput } from './billing-customer-avg-order-by-aggregate.input';
import { BillingCustomerMaxOrderByAggregateInput } from './billing-customer-max-order-by-aggregate.input';
import { BillingCustomerMinOrderByAggregateInput } from './billing-customer-min-order-by-aggregate.input';
import { BillingCustomerSumOrderByAggregateInput } from './billing-customer-sum-order-by-aggregate.input';

@InputType()
export class BillingCustomerOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    stripeCustomerId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    email?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => BillingCustomerCountOrderByAggregateInput, {nullable:true})
    _count?: BillingCustomerCountOrderByAggregateInput;

    @Field(() => BillingCustomerAvgOrderByAggregateInput, {nullable:true})
    _avg?: BillingCustomerAvgOrderByAggregateInput;

    @Field(() => BillingCustomerMaxOrderByAggregateInput, {nullable:true})
    _max?: BillingCustomerMaxOrderByAggregateInput;

    @Field(() => BillingCustomerMinOrderByAggregateInput, {nullable:true})
    _min?: BillingCustomerMinOrderByAggregateInput;

    @Field(() => BillingCustomerSumOrderByAggregateInput, {nullable:true})
    _sum?: BillingCustomerSumOrderByAggregateInput;
}
