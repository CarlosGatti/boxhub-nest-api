import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { Type } from 'class-transformer';
import { BillingPlanOrderByWithRelationInput } from './billing-plan-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Int } from '@nestjs/graphql';
import { BillingPlanCountAggregateInput } from './billing-plan-count-aggregate.input';
import { BillingPlanAvgAggregateInput } from './billing-plan-avg-aggregate.input';
import { BillingPlanSumAggregateInput } from './billing-plan-sum-aggregate.input';
import { BillingPlanMinAggregateInput } from './billing-plan-min-aggregate.input';
import { BillingPlanMaxAggregateInput } from './billing-plan-max-aggregate.input';

@ArgsType()
export class BillingPlanAggregateArgs {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;

    @Field(() => [BillingPlanOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<BillingPlanOrderByWithRelationInput>;

    @Field(() => BillingPlanWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => BillingPlanCountAggregateInput, {nullable:true})
    _count?: BillingPlanCountAggregateInput;

    @Field(() => BillingPlanAvgAggregateInput, {nullable:true})
    _avg?: BillingPlanAvgAggregateInput;

    @Field(() => BillingPlanSumAggregateInput, {nullable:true})
    _sum?: BillingPlanSumAggregateInput;

    @Field(() => BillingPlanMinAggregateInput, {nullable:true})
    _min?: BillingPlanMinAggregateInput;

    @Field(() => BillingPlanMaxAggregateInput, {nullable:true})
    _max?: BillingPlanMaxAggregateInput;
}
