import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { BillingSubscriptionCountAggregate } from './billing-subscription-count-aggregate.output';
import { BillingSubscriptionAvgAggregate } from './billing-subscription-avg-aggregate.output';
import { BillingSubscriptionSumAggregate } from './billing-subscription-sum-aggregate.output';
import { BillingSubscriptionMinAggregate } from './billing-subscription-min-aggregate.output';
import { BillingSubscriptionMaxAggregate } from './billing-subscription-max-aggregate.output';

@ObjectType()
export class AggregateBillingSubscription {

    @Field(() => BillingSubscriptionCountAggregate, {nullable:true})
    _count?: BillingSubscriptionCountAggregate;

    @Field(() => BillingSubscriptionAvgAggregate, {nullable:true})
    _avg?: BillingSubscriptionAvgAggregate;

    @Field(() => BillingSubscriptionSumAggregate, {nullable:true})
    _sum?: BillingSubscriptionSumAggregate;

    @Field(() => BillingSubscriptionMinAggregate, {nullable:true})
    _min?: BillingSubscriptionMinAggregate;

    @Field(() => BillingSubscriptionMaxAggregate, {nullable:true})
    _max?: BillingSubscriptionMaxAggregate;
}
