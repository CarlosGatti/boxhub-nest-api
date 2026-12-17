import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspScheduleMonthScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleMonthScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleMonthScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleMonthScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleMonthScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleMonthScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleMonthScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    year?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    month?: IntWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    publishedRevisionId?: StringNullableWithAggregatesFilter;
}
