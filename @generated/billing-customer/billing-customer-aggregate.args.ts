import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { Type } from 'class-transformer';
import { BillingCustomerOrderByWithRelationInput } from './billing-customer-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';
import { Int } from '@nestjs/graphql';
import { BillingCustomerCountAggregateInput } from './billing-customer-count-aggregate.input';
import { BillingCustomerAvgAggregateInput } from './billing-customer-avg-aggregate.input';
import { BillingCustomerSumAggregateInput } from './billing-customer-sum-aggregate.input';
import { BillingCustomerMinAggregateInput } from './billing-customer-min-aggregate.input';
import { BillingCustomerMaxAggregateInput } from './billing-customer-max-aggregate.input';

@ArgsType()
export class BillingCustomerAggregateArgs {

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;

    @Field(() => [BillingCustomerOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<BillingCustomerOrderByWithRelationInput>;

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => BillingCustomerCountAggregateInput, {nullable:true})
    _count?: BillingCustomerCountAggregateInput;

    @Field(() => BillingCustomerAvgAggregateInput, {nullable:true})
    _avg?: BillingCustomerAvgAggregateInput;

    @Field(() => BillingCustomerSumAggregateInput, {nullable:true})
    _sum?: BillingCustomerSumAggregateInput;

    @Field(() => BillingCustomerMinAggregateInput, {nullable:true})
    _min?: BillingCustomerMinAggregateInput;

    @Field(() => BillingCustomerMaxAggregateInput, {nullable:true})
    _max?: BillingCustomerMaxAggregateInput;
}
