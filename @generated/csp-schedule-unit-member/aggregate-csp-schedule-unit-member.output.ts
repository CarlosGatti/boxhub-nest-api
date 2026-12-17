import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCountAggregate } from './csp-schedule-unit-member-count-aggregate.output';
import { CspScheduleUnitMemberAvgAggregate } from './csp-schedule-unit-member-avg-aggregate.output';
import { CspScheduleUnitMemberSumAggregate } from './csp-schedule-unit-member-sum-aggregate.output';
import { CspScheduleUnitMemberMinAggregate } from './csp-schedule-unit-member-min-aggregate.output';
import { CspScheduleUnitMemberMaxAggregate } from './csp-schedule-unit-member-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleUnitMember {

    @Field(() => CspScheduleUnitMemberCountAggregate, {nullable:true})
    _count?: CspScheduleUnitMemberCountAggregate;

    @Field(() => CspScheduleUnitMemberAvgAggregate, {nullable:true})
    _avg?: CspScheduleUnitMemberAvgAggregate;

    @Field(() => CspScheduleUnitMemberSumAggregate, {nullable:true})
    _sum?: CspScheduleUnitMemberSumAggregate;

    @Field(() => CspScheduleUnitMemberMinAggregate, {nullable:true})
    _min?: CspScheduleUnitMemberMinAggregate;

    @Field(() => CspScheduleUnitMemberMaxAggregate, {nullable:true})
    _max?: CspScheduleUnitMemberMaxAggregate;
}
