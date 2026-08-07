import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumDefinedOrganizationRoleFilter } from '../prisma/enum-defined-organization-role-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationMemberScalarWhereInput {

    @Field(() => [DefinedOrganizationMemberScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationMemberScalarWhereInput>;

    @Field(() => [DefinedOrganizationMemberScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationMemberScalarWhereInput>;

    @Field(() => [DefinedOrganizationMemberScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationMemberScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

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
}
