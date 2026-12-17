import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspScheduleEmployeeScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleEmployeeScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleEmployeeScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleEmployeeScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleEmployeeScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleEmployeeScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleEmployeeScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    employeeNumber?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    badgeId?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    positionCode?: StringNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    displayName?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    teamId?: StringNullableWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;
}
