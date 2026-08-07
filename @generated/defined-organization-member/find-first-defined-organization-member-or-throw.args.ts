import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberOrderByWithRelationInput } from './defined-organization-member-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationMemberWhereUniqueInput } from './defined-organization-member-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberScalarFieldEnum } from './defined-organization-member-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationMemberOrThrowArgs {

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

    @Field(() => [DefinedOrganizationMemberScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationMemberScalarFieldEnum>;
}
