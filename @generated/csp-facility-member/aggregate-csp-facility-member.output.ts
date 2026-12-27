import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspFacilityMemberCountAggregate } from './csp-facility-member-count-aggregate.output';
import { CspFacilityMemberAvgAggregate } from './csp-facility-member-avg-aggregate.output';
import { CspFacilityMemberSumAggregate } from './csp-facility-member-sum-aggregate.output';
import { CspFacilityMemberMinAggregate } from './csp-facility-member-min-aggregate.output';
import { CspFacilityMemberMaxAggregate } from './csp-facility-member-max-aggregate.output';

@ObjectType()
export class AggregateCspFacilityMember {

    @Field(() => CspFacilityMemberCountAggregate, {nullable:true})
    _count?: CspFacilityMemberCountAggregate;

    @Field(() => CspFacilityMemberAvgAggregate, {nullable:true})
    _avg?: CspFacilityMemberAvgAggregate;

    @Field(() => CspFacilityMemberSumAggregate, {nullable:true})
    _sum?: CspFacilityMemberSumAggregate;

    @Field(() => CspFacilityMemberMinAggregate, {nullable:true})
    _min?: CspFacilityMemberMinAggregate;

    @Field(() => CspFacilityMemberMaxAggregate, {nullable:true})
    _max?: CspFacilityMemberMaxAggregate;
}
