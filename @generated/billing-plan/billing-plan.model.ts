import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { App } from '../app/app.model';
import { BillingSubscription } from '../billing-subscription/billing-subscription.model';
import { BillingPlanCount } from './billing-plan-count.output';

@ObjectType()
export class BillingPlan {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    description!: string | null;

    @Field(() => String, {nullable:true})
    stripePriceId!: string | null;

    @Field(() => String, {nullable:true})
    stripeProductId!: string | null;

    @Field(() => String, {nullable:false})
    interval!: string;

    @Field(() => Int, {nullable:true})
    amountCents!: number | null;

    @Field(() => String, {nullable:false,defaultValue:'usd'})
    currency!: string;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => App, {nullable:false})
    app?: App;

    @Field(() => [BillingSubscription], {nullable:true})
    subscriptions?: Array<BillingSubscription>;

    @Field(() => BillingPlanCount, {nullable:false})
    _count?: BillingPlanCount;
}
