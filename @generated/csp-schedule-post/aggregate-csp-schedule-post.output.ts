import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspSchedulePostCountAggregate } from './csp-schedule-post-count-aggregate.output';
import { CspSchedulePostMinAggregate } from './csp-schedule-post-min-aggregate.output';
import { CspSchedulePostMaxAggregate } from './csp-schedule-post-max-aggregate.output';

@ObjectType()
export class AggregateCspSchedulePost {

    @Field(() => CspSchedulePostCountAggregate, {nullable:true})
    _count?: CspSchedulePostCountAggregate;

    @Field(() => CspSchedulePostMinAggregate, {nullable:true})
    _min?: CspSchedulePostMinAggregate;

    @Field(() => CspSchedulePostMaxAggregate, {nullable:true})
    _max?: CspSchedulePostMaxAggregate;
}
