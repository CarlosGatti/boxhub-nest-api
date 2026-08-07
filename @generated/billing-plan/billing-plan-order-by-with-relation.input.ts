import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { AppOrderByWithRelationInput } from '../app/app-order-by-with-relation.input';
import { BillingSubscriptionOrderByRelationAggregateInput } from '../billing-subscription/billing-subscription-order-by-relation-aggregate.input';

@InputType()
export class BillingPlanOrderByWithRelationInput {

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

    @Field(() => AppOrderByWithRelationInput, {nullable:true})
    app?: AppOrderByWithRelationInput;

    @Field(() => BillingSubscriptionOrderByRelationAggregateInput, {nullable:true})
    subscriptions?: BillingSubscriptionOrderByRelationAggregateInput;
}
