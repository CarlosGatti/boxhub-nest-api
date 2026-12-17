import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleIdempotencyCountAggregate } from './csp-schedule-idempotency-count-aggregate.output';
import { CspScheduleIdempotencyMinAggregate } from './csp-schedule-idempotency-min-aggregate.output';
import { CspScheduleIdempotencyMaxAggregate } from './csp-schedule-idempotency-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleIdempotency {

    @Field(() => CspScheduleIdempotencyCountAggregate, {nullable:true})
    _count?: CspScheduleIdempotencyCountAggregate;

    @Field(() => CspScheduleIdempotencyMinAggregate, {nullable:true})
    _min?: CspScheduleIdempotencyMinAggregate;

    @Field(() => CspScheduleIdempotencyMaxAggregate, {nullable:true})
    _max?: CspScheduleIdempotencyMaxAggregate;
}
