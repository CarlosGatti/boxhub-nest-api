import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumDefinedOrganizationRoleWithAggregatesFilter } from '../prisma/enum-defined-organization-role-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationMemberScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationMemberScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationMemberScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationMemberScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationMemberScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationMemberScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationMemberScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    organizationId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => EnumDefinedOrganizationRoleWithAggregatesFilter, {nullable:true})
    role?: EnumDefinedOrganizationRoleWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
