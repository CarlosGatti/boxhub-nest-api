import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingProvider } from '../prisma/billing-provider.enum';
import { BillingSubscriptionStatus } from '../prisma/billing-subscription-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { BillingSubscriptionCountAggregate } from './billing-subscription-count-aggregate.output';
import { BillingSubscriptionAvgAggregate } from './billing-subscription-avg-aggregate.output';
import { BillingSubscriptionSumAggregate } from './billing-subscription-sum-aggregate.output';
import { BillingSubscriptionMinAggregate } from './billing-subscription-min-aggregate.output';
import { BillingSubscriptionMaxAggregate } from './billing-subscription-max-aggregate.output';

@ObjectType()
export class BillingSubscriptionGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => Int, {nullable:true})
    planId?: number;

    @Field(() => BillingProvider, {nullable:false})
    provider!: keyof typeof BillingProvider;

    @Field(() => String, {nullable:true})
    externalCustomerId?: string;

    @Field(() => String, {nullable:false})
    externalSubscriptionId!: string;

    @Field(() => BillingSubscriptionStatus, {nullable:false})
    status!: keyof typeof BillingSubscriptionStatus;

    @Field(() => Date, {nullable:true})
    currentPeriodStart?: Date | string;

    @Field(() => Date, {nullable:true})
    currentPeriodEnd?: Date | string;

    @Field(() => Boolean, {nullable:false})
    cancelAtPeriodEnd!: boolean;

    @Field(() => Date, {nullable:true})
    canceledAt?: Date | string;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
