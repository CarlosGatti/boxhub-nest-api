import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspFacilityRole } from '../prisma/csp-facility-role.enum';
import { CspFacilityMemberCountAggregate } from './csp-facility-member-count-aggregate.output';
import { CspFacilityMemberAvgAggregate } from './csp-facility-member-avg-aggregate.output';
import { CspFacilityMemberSumAggregate } from './csp-facility-member-sum-aggregate.output';
import { CspFacilityMemberMinAggregate } from './csp-facility-member-min-aggregate.output';
import { CspFacilityMemberMaxAggregate } from './csp-facility-member-max-aggregate.output';

@ObjectType()
export class CspFacilityMemberGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => CspFacilityRole, {nullable:false})
    role!: keyof typeof CspFacilityRole;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
