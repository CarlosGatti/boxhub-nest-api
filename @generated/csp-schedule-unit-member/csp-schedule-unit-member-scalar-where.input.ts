import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspScheduleUnitRoleFilter } from '../prisma/enum-csp-schedule-unit-role-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspScheduleUnitMemberScalarWhereInput {

    @Field(() => [CspScheduleUnitMemberScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleUnitMemberScalarWhereInput>;

    @Field(() => [CspScheduleUnitMemberScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleUnitMemberScalarWhereInput>;

    @Field(() => [CspScheduleUnitMemberScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleUnitMemberScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => EnumCspScheduleUnitRoleFilter, {nullable:true})
    role?: EnumCspScheduleUnitRoleFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    employeeId?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
