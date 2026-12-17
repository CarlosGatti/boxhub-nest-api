import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspSchedulePostCountAggregate } from './csp-schedule-post-count-aggregate.output';
import { CspSchedulePostMinAggregate } from './csp-schedule-post-min-aggregate.output';
import { CspSchedulePostMaxAggregate } from './csp-schedule-post-max-aggregate.output';

@ObjectType()
export class CspSchedulePostGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspSchedulePostCountAggregate, {nullable:true})
    _count?: CspSchedulePostCountAggregate;

    @Field(() => CspSchedulePostMinAggregate, {nullable:true})
    _min?: CspSchedulePostMinAggregate;

    @Field(() => CspSchedulePostMaxAggregate, {nullable:true})
    _max?: CspSchedulePostMaxAggregate;
}
