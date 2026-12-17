import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionOrderByWithAggregationInput } from './csp-schedule-revision-order-by-with-aggregation.input';
import { CspScheduleRevisionScalarFieldEnum } from './csp-schedule-revision-scalar-field.enum';
import { CspScheduleRevisionScalarWhereWithAggregatesInput } from './csp-schedule-revision-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionCountAggregateInput } from './csp-schedule-revision-count-aggregate.input';
import { CspScheduleRevisionAvgAggregateInput } from './csp-schedule-revision-avg-aggregate.input';
import { CspScheduleRevisionSumAggregateInput } from './csp-schedule-revision-sum-aggregate.input';
import { CspScheduleRevisionMinAggregateInput } from './csp-schedule-revision-min-aggregate.input';
import { CspScheduleRevisionMaxAggregateInput } from './csp-schedule-revision-max-aggregate.input';

@ArgsType()
export class CspScheduleRevisionGroupByArgs {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => [CspScheduleRevisionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleRevisionOrderByWithAggregationInput>;

    @Field(() => [CspScheduleRevisionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleRevisionScalarFieldEnum>;

    @Field(() => CspScheduleRevisionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleRevisionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleRevisionCountAggregateInput, {nullable:true})
    _count?: CspScheduleRevisionCountAggregateInput;

    @Field(() => CspScheduleRevisionAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleRevisionAvgAggregateInput;

    @Field(() => CspScheduleRevisionSumAggregateInput, {nullable:true})
    _sum?: CspScheduleRevisionSumAggregateInput;

    @Field(() => CspScheduleRevisionMinAggregateInput, {nullable:true})
    _min?: CspScheduleRevisionMinAggregateInput;

    @Field(() => CspScheduleRevisionMaxAggregateInput, {nullable:true})
    _max?: CspScheduleRevisionMaxAggregateInput;
}
