import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingProvider } from '../prisma/billing-provider.enum';
import { BillingSubscriptionStatus } from '../prisma/billing-subscription-status.enum';

@ObjectType()
export class BillingSubscriptionMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    userId?: number;

    @Field(() => Int, {nullable:true})
    appId?: number;

    @Field(() => Int, {nullable:true})
    planId?: number;

    @Field(() => BillingProvider, {nullable:true})
    provider?: keyof typeof BillingProvider;

    @Field(() => String, {nullable:true})
    externalCustomerId?: string;

    @Field(() => String, {nullable:true})
    externalSubscriptionId?: string;

    @Field(() => BillingSubscriptionStatus, {nullable:true})
    status?: keyof typeof BillingSubscriptionStatus;

    @Field(() => Date, {nullable:true})
    currentPeriodStart?: Date | string;

    @Field(() => Date, {nullable:true})
    currentPeriodEnd?: Date | string;

    @Field(() => Boolean, {nullable:true})
    cancelAtPeriodEnd?: boolean;

    @Field(() => Date, {nullable:true})
    canceledAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
