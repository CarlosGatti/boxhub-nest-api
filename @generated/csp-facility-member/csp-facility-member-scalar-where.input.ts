import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspFacilityRoleFilter } from '../prisma/enum-csp-facility-role-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspFacilityMemberScalarWhereInput {

    @Field(() => [CspFacilityMemberScalarWhereInput], {nullable:true})
    AND?: Array<CspFacilityMemberScalarWhereInput>;

    @Field(() => [CspFacilityMemberScalarWhereInput], {nullable:true})
    OR?: Array<CspFacilityMemberScalarWhereInput>;

    @Field(() => [CspFacilityMemberScalarWhereInput], {nullable:true})
    NOT?: Array<CspFacilityMemberScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => EnumCspFacilityRoleFilter, {nullable:true})
    role?: EnumCspFacilityRoleFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
