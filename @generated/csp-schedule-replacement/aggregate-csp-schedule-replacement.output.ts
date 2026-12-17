import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleReplacementCountAggregate } from './csp-schedule-replacement-count-aggregate.output';
import { CspScheduleReplacementMinAggregate } from './csp-schedule-replacement-min-aggregate.output';
import { CspScheduleReplacementMaxAggregate } from './csp-schedule-replacement-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleReplacement {

    @Field(() => CspScheduleReplacementCountAggregate, {nullable:true})
    _count?: CspScheduleReplacementCountAggregate;

    @Field(() => CspScheduleReplacementMinAggregate, {nullable:true})
    _min?: CspScheduleReplacementMinAggregate;

    @Field(() => CspScheduleReplacementMaxAggregate, {nullable:true})
    _max?: CspScheduleReplacementMaxAggregate;
}
