import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { Type } from 'class-transformer';
import { BillingPlanOrderByWithAggregationInput } from './billing-plan-order-by-with-aggregation.input';
import { BillingPlanScalarFieldEnum } from './billing-plan-scalar-field.enum';
import { BillingPlanScalarWhereWithAggregatesInput } from './billing-plan-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { BillingPlanCountAggregateInput } from './billing-plan-count-aggregate.input';
import { BillingPlanAvgAggregateInput } from './billing-plan-avg-aggregate.input';
import { BillingPlanSumAggregateInput } from './billing-plan-sum-aggregate.input';
import { BillingPlanMinAggregateInput } from './billing-plan-min-aggregate.input';
import { BillingPlanMaxAggregateInput } from './billing-plan-max-aggregate.input';

@ArgsType()
export class BillingPlanGroupByArgs {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;

    @Field(() => [BillingPlanOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<BillingPlanOrderByWithAggregationInput>;

    @Field(() => [BillingPlanScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof BillingPlanScalarFieldEnum>;

    @Field(() => BillingPlanScalarWhereWithAggregatesInput, {nullable:true})
    having?: BillingPlanScalarWhereWithAggregatesInput;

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
