import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleIdempotencyCountAggregate } from './csp-schedule-idempotency-count-aggregate.output';
import { CspScheduleIdempotencyMinAggregate } from './csp-schedule-idempotency-min-aggregate.output';
import { CspScheduleIdempotencyMaxAggregate } from './csp-schedule-idempotency-max-aggregate.output';

@ObjectType()
export class CspScheduleIdempotencyGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:true})
    revisionId?: string;

    @Field(() => String, {nullable:false})
    operation!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    result?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => CspScheduleIdempotencyCountAggregate, {nullable:true})
    _count?: CspScheduleIdempotencyCountAggregate;

    @Field(() => CspScheduleIdempotencyMinAggregate, {nullable:true})
    _min?: CspScheduleIdempotencyMinAggregate;

    @Field(() => CspScheduleIdempotencyMaxAggregate, {nullable:true})
    _max?: CspScheduleIdempotencyMaxAggregate;
}
