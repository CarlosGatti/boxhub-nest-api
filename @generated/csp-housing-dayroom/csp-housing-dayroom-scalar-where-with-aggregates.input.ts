import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspHousingDayroomScalarWhereWithAggregatesInput {

    @Field(() => [CspHousingDayroomScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspHousingDayroomScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingDayroomScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspHousingDayroomScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingDayroomScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspHousingDayroomScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    podId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;
}
