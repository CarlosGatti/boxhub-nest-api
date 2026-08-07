import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionOrderByWithRelationInput } from './billing-subscription-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Int } from '@nestjs/graphql';
import { BillingSubscriptionCountAggregateInput } from './billing-subscription-count-aggregate.input';
import { BillingSubscriptionAvgAggregateInput } from './billing-subscription-avg-aggregate.input';
import { BillingSubscriptionSumAggregateInput } from './billing-subscription-sum-aggregate.input';
import { BillingSubscriptionMinAggregateInput } from './billing-subscription-min-aggregate.input';
import { BillingSubscriptionMaxAggregateInput } from './billing-subscription-max-aggregate.input';

@ArgsType()
export class BillingSubscriptionAggregateArgs {

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    @Type(() => BillingSubscriptionWhereInput)
    where?: BillingSubscriptionWhereInput;

    @Field(() => [BillingSubscriptionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<BillingSubscriptionOrderByWithRelationInput>;

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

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
