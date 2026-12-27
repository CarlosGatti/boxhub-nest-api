import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspShiftHandoffScalarWhereInput {

    @Field(() => [CspShiftHandoffScalarWhereInput], {nullable:true})
    AND?: Array<CspShiftHandoffScalarWhereInput>;

    @Field(() => [CspShiftHandoffScalarWhereInput], {nullable:true})
    OR?: Array<CspShiftHandoffScalarWhereInput>;

    @Field(() => [CspShiftHandoffScalarWhereInput], {nullable:true})
    NOT?: Array<CspShiftHandoffScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    fromShiftCode?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    toShiftCode?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    handoffAt?: DateTimeFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    acknowledgedByUserId?: IntNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    acknowledgedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;
}
