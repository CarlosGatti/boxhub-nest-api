import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumCspScheduleUnitRoleWithAggregatesFilter } from '../prisma/enum-csp-schedule-unit-role-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspScheduleUnitMemberScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleUnitMemberScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleUnitMemberScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleUnitMemberScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleUnitMemberScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleUnitMemberScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleUnitMemberScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => EnumCspScheduleUnitRoleWithAggregatesFilter, {nullable:true})
    role?: EnumCspScheduleUnitRoleWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    employeeId?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
