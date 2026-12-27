import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspPorterPositionScalarWhereInput {

    @Field(() => [CspPorterPositionScalarWhereInput], {nullable:true})
    AND?: Array<CspPorterPositionScalarWhereInput>;

    @Field(() => [CspPorterPositionScalarWhereInput], {nullable:true})
    OR?: Array<CspPorterPositionScalarWhereInput>;

    @Field(() => [CspPorterPositionScalarWhereInput], {nullable:true})
    NOT?: Array<CspPorterPositionScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    description?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeAreaId?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    maxActiveAssignments?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
