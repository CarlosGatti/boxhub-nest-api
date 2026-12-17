import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthOrderByWithAggregationInput } from './csp-schedule-month-order-by-with-aggregation.input';
import { CspScheduleMonthScalarFieldEnum } from './csp-schedule-month-scalar-field.enum';
import { CspScheduleMonthScalarWhereWithAggregatesInput } from './csp-schedule-month-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleMonthCountAggregateInput } from './csp-schedule-month-count-aggregate.input';
import { CspScheduleMonthAvgAggregateInput } from './csp-schedule-month-avg-aggregate.input';
import { CspScheduleMonthSumAggregateInput } from './csp-schedule-month-sum-aggregate.input';
import { CspScheduleMonthMinAggregateInput } from './csp-schedule-month-min-aggregate.input';
import { CspScheduleMonthMaxAggregateInput } from './csp-schedule-month-max-aggregate.input';

@ArgsType()
export class CspScheduleMonthGroupByArgs {

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    @Type(() => CspScheduleMonthWhereInput)
    where?: CspScheduleMonthWhereInput;

    @Field(() => [CspScheduleMonthOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleMonthOrderByWithAggregationInput>;

    @Field(() => [CspScheduleMonthScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleMonthScalarFieldEnum>;

    @Field(() => CspScheduleMonthScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleMonthScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleMonthCountAggregateInput, {nullable:true})
    _count?: CspScheduleMonthCountAggregateInput;

    @Field(() => CspScheduleMonthAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleMonthAvgAggregateInput;

    @Field(() => CspScheduleMonthSumAggregateInput, {nullable:true})
    _sum?: CspScheduleMonthSumAggregateInput;

    @Field(() => CspScheduleMonthMinAggregateInput, {nullable:true})
    _min?: CspScheduleMonthMinAggregateInput;

    @Field(() => CspScheduleMonthMaxAggregateInput, {nullable:true})
    _max?: CspScheduleMonthMaxAggregateInput;
}
