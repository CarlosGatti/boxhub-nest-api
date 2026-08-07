import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationRole } from '../prisma/defined-organization-role.enum';
import { DefinedOrganizationMemberCountAggregate } from './defined-organization-member-count-aggregate.output';
import { DefinedOrganizationMemberAvgAggregate } from './defined-organization-member-avg-aggregate.output';
import { DefinedOrganizationMemberSumAggregate } from './defined-organization-member-sum-aggregate.output';
import { DefinedOrganizationMemberMinAggregate } from './defined-organization-member-min-aggregate.output';
import { DefinedOrganizationMemberMaxAggregate } from './defined-organization-member-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationMemberGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => DefinedOrganizationRole, {nullable:false})
    role!: keyof typeof DefinedOrganizationRole;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
