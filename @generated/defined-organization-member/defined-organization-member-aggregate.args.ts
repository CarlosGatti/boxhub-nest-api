import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberOrderByWithRelationInput } from './defined-organization-member-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberCountAggregateInput } from './defined-organization-member-count-aggregate.input';
import { DefinedOrganizationMemberAvgAggregateInput } from './defined-organization-member-avg-aggregate.input';
import { DefinedOrganizationMemberSumAggregateInput } from './defined-organization-member-sum-aggregate.input';
import { DefinedOrganizationMemberMinAggregateInput } from './defined-organization-member-min-aggregate.input';
import { DefinedOrganizationMemberMaxAggregateInput } from './defined-organization-member-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationMemberAggregateArgs {

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereInput)
    where?: DefinedOrganizationMemberWhereInput;

    @Field(() => [DefinedOrganizationMemberOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationMemberOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationMemberWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationMemberWhereUniqueInput, 'id' | 'organizationId_userId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationMemberCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationMemberCountAggregateInput;

    @Field(() => DefinedOrganizationMemberAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationMemberAvgAggregateInput;

    @Field(() => DefinedOrganizationMemberSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationMemberSumAggregateInput;

    @Field(() => DefinedOrganizationMemberMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationMemberMinAggregateInput;

    @Field(() => DefinedOrganizationMemberMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationMemberMaxAggregateInput;
}
