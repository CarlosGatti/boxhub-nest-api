import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { BillingPlanCountAggregate } from './billing-plan-count-aggregate.output';
import { BillingPlanAvgAggregate } from './billing-plan-avg-aggregate.output';
import { BillingPlanSumAggregate } from './billing-plan-sum-aggregate.output';
import { BillingPlanMinAggregate } from './billing-plan-min-aggregate.output';
import { BillingPlanMaxAggregate } from './billing-plan-max-aggregate.output';

@ObjectType()
export class AggregateBillingPlan {

    @Field(() => BillingPlanCountAggregate, {nullable:true})
    _count?: BillingPlanCountAggregate;

    @Field(() => BillingPlanAvgAggregate, {nullable:true})
    _avg?: BillingPlanAvgAggregate;

    @Field(() => BillingPlanSumAggregate, {nullable:true})
    _sum?: BillingPlanSumAggregate;

    @Field(() => BillingPlanMinAggregate, {nullable:true})
    _min?: BillingPlanMinAggregate;

    @Field(() => BillingPlanMaxAggregate, {nullable:true})
    _max?: BillingPlanMaxAggregate;
}
