import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingPlanCountAggregate } from './billing-plan-count-aggregate.output';
import { BillingPlanAvgAggregate } from './billing-plan-avg-aggregate.output';
import { BillingPlanSumAggregate } from './billing-plan-sum-aggregate.output';
import { BillingPlanMinAggregate } from './billing-plan-min-aggregate.output';
import { BillingPlanMaxAggregate } from './billing-plan-max-aggregate.output';

@ObjectType()
export class BillingPlanGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => String, {nullable:true})
    stripePriceId?: string;

    @Field(() => String, {nullable:true})
    stripeProductId?: string;

    @Field(() => String, {nullable:false})
    interval!: string;

    @Field(() => Int, {nullable:true})
    amountCents?: number;

    @Field(() => String, {nullable:false})
    currency!: string;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
