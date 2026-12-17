import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspScheduleEmployeeScalarWhereInput {

    @Field(() => [CspScheduleEmployeeScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleEmployeeScalarWhereInput>;

    @Field(() => [CspScheduleEmployeeScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleEmployeeScalarWhereInput>;

    @Field(() => [CspScheduleEmployeeScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleEmployeeScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    employeeNumber?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    badgeId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    positionCode?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    displayName?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    teamId?: StringNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;
}
