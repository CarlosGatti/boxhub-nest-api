import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { Type } from 'class-transformer';
import { BillingCustomerOrderByWithAggregationInput } from './billing-customer-order-by-with-aggregation.input';
import { BillingCustomerScalarFieldEnum } from './billing-customer-scalar-field.enum';
import { BillingCustomerScalarWhereWithAggregatesInput } from './billing-customer-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { BillingCustomerCountAggregateInput } from './billing-customer-count-aggregate.input';
import { BillingCustomerAvgAggregateInput } from './billing-customer-avg-aggregate.input';
import { BillingCustomerSumAggregateInput } from './billing-customer-sum-aggregate.input';
import { BillingCustomerMinAggregateInput } from './billing-customer-min-aggregate.input';
import { BillingCustomerMaxAggregateInput } from './billing-customer-max-aggregate.input';

@ArgsType()
export class BillingCustomerGroupByArgs {

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;

    @Field(() => [BillingCustomerOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<BillingCustomerOrderByWithAggregationInput>;

    @Field(() => [BillingCustomerScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof BillingCustomerScalarFieldEnum>;

    @Field(() => BillingCustomerScalarWhereWithAggregatesInput, {nullable:true})
    having?: BillingCustomerScalarWhereWithAggregatesInput;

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
