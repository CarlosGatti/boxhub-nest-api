import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleUnitCountAggregate } from './csp-schedule-unit-count-aggregate.output';
import { CspScheduleUnitMinAggregate } from './csp-schedule-unit-min-aggregate.output';
import { CspScheduleUnitMaxAggregate } from './csp-schedule-unit-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleUnit {

    @Field(() => CspScheduleUnitCountAggregate, {nullable:true})
    _count?: CspScheduleUnitCountAggregate;

    @Field(() => CspScheduleUnitMinAggregate, {nullable:true})
    _min?: CspScheduleUnitMinAggregate;

    @Field(() => CspScheduleUnitMaxAggregate, {nullable:true})
    _max?: CspScheduleUnitMaxAggregate;
}
