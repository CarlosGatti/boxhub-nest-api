import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingProvider } from '../prisma/billing-provider.enum';
import { BillingSubscriptionStatus } from '../prisma/billing-subscription-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { User } from '../user/user.model';
import { App } from '../app/app.model';
import { BillingPlan } from '../billing-plan/billing-plan.model';

@ObjectType()
export class BillingSubscription {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => Int, {nullable:true})
    planId!: number | null;

    @Field(() => BillingProvider, {nullable:false,defaultValue:'STRIPE'})
    provider!: keyof typeof BillingProvider;

    @Field(() => String, {nullable:true})
    externalCustomerId!: string | null;

    @Field(() => String, {nullable:false})
    externalSubscriptionId!: string;

    @Field(() => BillingSubscriptionStatus, {nullable:false,defaultValue:'INCOMPLETE'})
    status!: keyof typeof BillingSubscriptionStatus;

    @Field(() => Date, {nullable:true})
    currentPeriodStart!: Date | null;

    @Field(() => Date, {nullable:true})
    currentPeriodEnd!: Date | null;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    cancelAtPeriodEnd!: boolean;

    @Field(() => Date, {nullable:true})
    canceledAt!: Date | null;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata!: any | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => User, {nullable:false})
    user?: User;

    @Field(() => App, {nullable:false})
    app?: App;

    @Field(() => BillingPlan, {nullable:true})
    plan?: BillingPlan | null;
}
