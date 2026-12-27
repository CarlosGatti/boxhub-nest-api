import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumCspFacilityRoleWithAggregatesFilter } from '../prisma/enum-csp-facility-role-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspFacilityMemberScalarWhereWithAggregatesInput {

    @Field(() => [CspFacilityMemberScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspFacilityMemberScalarWhereWithAggregatesInput>;

    @Field(() => [CspFacilityMemberScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspFacilityMemberScalarWhereWithAggregatesInput>;

    @Field(() => [CspFacilityMemberScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspFacilityMemberScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => EnumCspFacilityRoleWithAggregatesFilter, {nullable:true})
    role?: EnumCspFacilityRoleWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
