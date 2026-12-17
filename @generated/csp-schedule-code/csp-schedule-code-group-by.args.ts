import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeWhereInput } from './csp-schedule-code-where.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeOrderByWithAggregationInput } from './csp-schedule-code-order-by-with-aggregation.input';
import { CspScheduleCodeScalarFieldEnum } from './csp-schedule-code-scalar-field.enum';
import { CspScheduleCodeScalarWhereWithAggregatesInput } from './csp-schedule-code-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleCodeCountAggregateInput } from './csp-schedule-code-count-aggregate.input';
import { CspScheduleCodeMinAggregateInput } from './csp-schedule-code-min-aggregate.input';
import { CspScheduleCodeMaxAggregateInput } from './csp-schedule-code-max-aggregate.input';

@ArgsType()
export class CspScheduleCodeGroupByArgs {

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    @Type(() => CspScheduleCodeWhereInput)
    where?: CspScheduleCodeWhereInput;

    @Field(() => [CspScheduleCodeOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleCodeOrderByWithAggregationInput>;

    @Field(() => [CspScheduleCodeScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleCodeScalarFieldEnum>;

    @Field(() => CspScheduleCodeScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleCodeScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleCodeCountAggregateInput, {nullable:true})
    _count?: CspScheduleCodeCountAggregateInput;

    @Field(() => CspScheduleCodeMinAggregateInput, {nullable:true})
    _min?: CspScheduleCodeMinAggregateInput;

    @Field(() => CspScheduleCodeMaxAggregateInput, {nullable:true})
    _max?: CspScheduleCodeMaxAggregateInput;
}
