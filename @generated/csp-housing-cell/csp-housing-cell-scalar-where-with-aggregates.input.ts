import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspHousingCellScalarWhereWithAggregatesInput {

    @Field(() => [CspHousingCellScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspHousingCellScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingCellScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspHousingCellScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingCellScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspHousingCellScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    tierId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    capacity?: IntWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;
}
