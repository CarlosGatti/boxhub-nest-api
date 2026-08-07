import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { BillingCustomerCountAggregate } from './billing-customer-count-aggregate.output';
import { BillingCustomerAvgAggregate } from './billing-customer-avg-aggregate.output';
import { BillingCustomerSumAggregate } from './billing-customer-sum-aggregate.output';
import { BillingCustomerMinAggregate } from './billing-customer-min-aggregate.output';
import { BillingCustomerMaxAggregate } from './billing-customer-max-aggregate.output';

@ObjectType()
export class AggregateBillingCustomer {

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
