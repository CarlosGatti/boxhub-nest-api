import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingProvider } from '../prisma/billing-provider.enum';
import { BillingSubscriptionStatus } from '../prisma/billing-subscription-status.enum';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class BillingSubscriptionUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => Int, {nullable:true})
    planId?: number;

    @Field(() => BillingProvider, {nullable:true})
    provider?: keyof typeof BillingProvider;

    @Field(() => String, {nullable:true})
    externalCustomerId?: string;

    @Field(() => String, {nullable:false})
    externalSubscriptionId!: string;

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

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
