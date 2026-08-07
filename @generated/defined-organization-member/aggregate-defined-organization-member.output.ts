import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCountAggregate } from './defined-organization-member-count-aggregate.output';
import { DefinedOrganizationMemberAvgAggregate } from './defined-organization-member-avg-aggregate.output';
import { DefinedOrganizationMemberSumAggregate } from './defined-organization-member-sum-aggregate.output';
import { DefinedOrganizationMemberMinAggregate } from './defined-organization-member-min-aggregate.output';
import { DefinedOrganizationMemberMaxAggregate } from './defined-organization-member-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationMember {

    @Field(() => DefinedOrganizationMemberCountAggregate, {nullable:true})
    _count?: DefinedOrganizationMemberCountAggregate;

    @Field(() => DefinedOrganizationMemberAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationMemberAvgAggregate;

    @Field(() => DefinedOrganizationMemberSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationMemberSumAggregate;

    @Field(() => DefinedOrganizationMemberMinAggregate, {nullable:true})
    _min?: DefinedOrganizationMemberMinAggregate;

    @Field(() => DefinedOrganizationMemberMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationMemberMaxAggregate;
}
