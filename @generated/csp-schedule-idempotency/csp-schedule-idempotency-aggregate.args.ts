import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyWhereInput } from './csp-schedule-idempotency-where.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyOrderByWithRelationInput } from './csp-schedule-idempotency-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleIdempotencyCountAggregateInput } from './csp-schedule-idempotency-count-aggregate.input';
import { CspScheduleIdempotencyMinAggregateInput } from './csp-schedule-idempotency-min-aggregate.input';
import { CspScheduleIdempotencyMaxAggregateInput } from './csp-schedule-idempotency-max-aggregate.input';

@ArgsType()
export class CspScheduleIdempotencyAggregateArgs {

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereInput)
    where?: CspScheduleIdempotencyWhereInput;

    @Field(() => [CspScheduleIdempotencyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleIdempotencyOrderByWithRelationInput>;

    @Field(() => CspScheduleIdempotencyWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>;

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
