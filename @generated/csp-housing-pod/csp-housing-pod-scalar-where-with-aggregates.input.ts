import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspHousingPodScalarWhereWithAggregatesInput {

    @Field(() => [CspHousingPodScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspHousingPodScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingPodScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspHousingPodScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingPodScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspHousingPodScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;
}
