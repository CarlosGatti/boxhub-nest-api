import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberOrganizationIdUserIdCompoundUniqueInput } from './defined-organization-member-organization-id-user-id-compound-unique.input';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumDefinedOrganizationRoleFilter } from '../prisma/enum-defined-organization-role-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationMemberWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => DefinedOrganizationMemberOrganizationIdUserIdCompoundUniqueInput, {nullable:true})
    organizationId_userId?: DefinedOrganizationMemberOrganizationIdUserIdCompoundUniqueInput;

    @Field(() => [DefinedOrganizationMemberWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationMemberWhereInput>;

    @Field(() => [DefinedOrganizationMemberWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationMemberWhereInput>;

    @Field(() => [DefinedOrganizationMemberWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationMemberWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => EnumDefinedOrganizationRoleFilter, {nullable:true})
    role?: EnumDefinedOrganizationRoleFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    user?: UserRelationFilter;
}
