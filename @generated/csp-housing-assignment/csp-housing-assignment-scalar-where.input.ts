import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspHousingAssignmentScalarWhereInput {

    @Field(() => [CspHousingAssignmentScalarWhereInput], {nullable:true})
    AND?: Array<CspHousingAssignmentScalarWhereInput>;

    @Field(() => [CspHousingAssignmentScalarWhereInput], {nullable:true})
    OR?: Array<CspHousingAssignmentScalarWhereInput>;

    @Field(() => [CspHousingAssignmentScalarWhereInput], {nullable:true})
    NOT?: Array<CspHousingAssignmentScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    cellId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    startedAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    endedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    verifiedAt?: DateTimeNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    verifiedByUserId?: IntNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;
}
