import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspScheduleMonthScalarWhereInput {

    @Field(() => [CspScheduleMonthScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleMonthScalarWhereInput>;

    @Field(() => [CspScheduleMonthScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleMonthScalarWhereInput>;

    @Field(() => [CspScheduleMonthScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleMonthScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    year?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    month?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    publishedRevisionId?: StringNullableFilter;
}
