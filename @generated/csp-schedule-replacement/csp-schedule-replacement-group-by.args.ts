import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementWhereInput } from './csp-schedule-replacement-where.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementOrderByWithAggregationInput } from './csp-schedule-replacement-order-by-with-aggregation.input';
import { CspScheduleReplacementScalarFieldEnum } from './csp-schedule-replacement-scalar-field.enum';
import { CspScheduleReplacementScalarWhereWithAggregatesInput } from './csp-schedule-replacement-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleReplacementCountAggregateInput } from './csp-schedule-replacement-count-aggregate.input';
import { CspScheduleReplacementMinAggregateInput } from './csp-schedule-replacement-min-aggregate.input';
import { CspScheduleReplacementMaxAggregateInput } from './csp-schedule-replacement-max-aggregate.input';

@ArgsType()
export class CspScheduleReplacementGroupByArgs {

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    @Type(() => CspScheduleReplacementWhereInput)
    where?: CspScheduleReplacementWhereInput;

    @Field(() => [CspScheduleReplacementOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleReplacementOrderByWithAggregationInput>;

    @Field(() => [CspScheduleReplacementScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleReplacementScalarFieldEnum>;

    @Field(() => CspScheduleReplacementScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleReplacementScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleReplacementCountAggregateInput, {nullable:true})
    _count?: CspScheduleReplacementCountAggregateInput;

    @Field(() => CspScheduleReplacementMinAggregateInput, {nullable:true})
    _min?: CspScheduleReplacementMinAggregateInput;

    @Field(() => CspScheduleReplacementMaxAggregateInput, {nullable:true})
    _max?: CspScheduleReplacementMaxAggregateInput;
}
