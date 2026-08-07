import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionOrderByWithAggregationInput } from './billing-subscription-order-by-with-aggregation.input';
import { BillingSubscriptionScalarFieldEnum } from './billing-subscription-scalar-field.enum';
import { BillingSubscriptionScalarWhereWithAggregatesInput } from './billing-subscription-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { BillingSubscriptionCountAggregateInput } from './billing-subscription-count-aggregate.input';
import { BillingSubscriptionAvgAggregateInput } from './billing-subscription-avg-aggregate.input';
import { BillingSubscriptionSumAggregateInput } from './billing-subscription-sum-aggregate.input';
import { BillingSubscriptionMinAggregateInput } from './billing-subscription-min-aggregate.input';
import { BillingSubscriptionMaxAggregateInput } from './billing-subscription-max-aggregate.input';

@ArgsType()
export class BillingSubscriptionGroupByArgs {

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    @Type(() => BillingSubscriptionWhereInput)
    where?: BillingSubscriptionWhereInput;

    @Field(() => [BillingSubscriptionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<BillingSubscriptionOrderByWithAggregationInput>;

    @Field(() => [BillingSubscriptionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof BillingSubscriptionScalarFieldEnum>;

    @Field(() => BillingSubscriptionScalarWhereWithAggregatesInput, {nullable:true})
    having?: BillingSubscriptionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => BillingSubscriptionCountAggregateInput, {nullable:true})
    _count?: BillingSubscriptionCountAggregateInput;

    @Field(() => BillingSubscriptionAvgAggregateInput, {nullable:true})
    _avg?: BillingSubscriptionAvgAggregateInput;

    @Field(() => BillingSubscriptionSumAggregateInput, {nullable:true})
    _sum?: BillingSubscriptionSumAggregateInput;

    @Field(() => BillingSubscriptionMinAggregateInput, {nullable:true})
    _min?: BillingSubscriptionMinAggregateInput;

    @Field(() => BillingSubscriptionMaxAggregateInput, {nullable:true})
    _max?: BillingSubscriptionMaxAggregateInput;
}
