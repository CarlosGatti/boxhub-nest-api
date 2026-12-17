import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Type } from 'class-transformer';
import { CspSchedulePostOrderByWithAggregationInput } from './csp-schedule-post-order-by-with-aggregation.input';
import { CspSchedulePostScalarFieldEnum } from './csp-schedule-post-scalar-field.enum';
import { CspSchedulePostScalarWhereWithAggregatesInput } from './csp-schedule-post-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspSchedulePostCountAggregateInput } from './csp-schedule-post-count-aggregate.input';
import { CspSchedulePostMinAggregateInput } from './csp-schedule-post-min-aggregate.input';
import { CspSchedulePostMaxAggregateInput } from './csp-schedule-post-max-aggregate.input';

@ArgsType()
export class CspSchedulePostGroupByArgs {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;

    @Field(() => [CspSchedulePostOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspSchedulePostOrderByWithAggregationInput>;

    @Field(() => [CspSchedulePostScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspSchedulePostScalarFieldEnum>;

    @Field(() => CspSchedulePostScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspSchedulePostScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspSchedulePostCountAggregateInput, {nullable:true})
    _count?: CspSchedulePostCountAggregateInput;

    @Field(() => CspSchedulePostMinAggregateInput, {nullable:true})
    _min?: CspSchedulePostMinAggregateInput;

    @Field(() => CspSchedulePostMaxAggregateInput, {nullable:true})
    _max?: CspSchedulePostMaxAggregateInput;
}
