import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyWhereInput } from './csp-schedule-idempotency-where.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyOrderByWithAggregationInput } from './csp-schedule-idempotency-order-by-with-aggregation.input';
import { CspScheduleIdempotencyScalarFieldEnum } from './csp-schedule-idempotency-scalar-field.enum';
import { CspScheduleIdempotencyScalarWhereWithAggregatesInput } from './csp-schedule-idempotency-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleIdempotencyCountAggregateInput } from './csp-schedule-idempotency-count-aggregate.input';
import { CspScheduleIdempotencyMinAggregateInput } from './csp-schedule-idempotency-min-aggregate.input';
import { CspScheduleIdempotencyMaxAggregateInput } from './csp-schedule-idempotency-max-aggregate.input';

@ArgsType()
export class CspScheduleIdempotencyGroupByArgs {

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereInput)
    where?: CspScheduleIdempotencyWhereInput;

    @Field(() => [CspScheduleIdempotencyOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleIdempotencyOrderByWithAggregationInput>;

    @Field(() => [CspScheduleIdempotencyScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleIdempotencyScalarFieldEnum>;

    @Field(() => CspScheduleIdempotencyScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleIdempotencyScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleIdempotencyCountAggregateInput, {nullable:true})
    _count?: CspScheduleIdempotencyCountAggregateInput;

    @Field(() => CspScheduleIdempotencyMinAggregateInput, {nullable:true})
    _min?: CspScheduleIdempotencyMinAggregateInput;

    @Field(() => CspScheduleIdempotencyMaxAggregateInput, {nullable:true})
    _max?: CspScheduleIdempotencyMaxAggregateInput;
}
