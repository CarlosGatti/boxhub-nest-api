import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingCustomerCountAggregate } from './billing-customer-count-aggregate.output';
import { BillingCustomerAvgAggregate } from './billing-customer-avg-aggregate.output';
import { BillingCustomerSumAggregate } from './billing-customer-sum-aggregate.output';
import { BillingCustomerMinAggregate } from './billing-customer-min-aggregate.output';
import { BillingCustomerMaxAggregate } from './billing-customer-max-aggregate.output';

@ObjectType()
export class BillingCustomerGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => String, {nullable:false})
    stripeCustomerId!: string;

    @Field(() => String, {nullable:false})
    email!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => BillingCustomerCountAggregate, {nullable:true})
    _count?: BillingCustomerCountAggregate;

    @Field(() => BillingCustomerAvgAggregate, {nullable:true})
    _avg?: BillingCustomerAvgAggregate;

    @Field(() => BillingCustomerSumAggregate, {nullable:true})
    _sum?: BillingCustomerSumAggregate;

    @Field(() => BillingCustomerMinAggregate, {nullable:true})
    _min?: BillingCustomerMinAggregate;

    @Field(() => BillingCustomerMaxAggregate, {nullable:true})
    _max?: BillingCustomerMaxAggregate;
}
