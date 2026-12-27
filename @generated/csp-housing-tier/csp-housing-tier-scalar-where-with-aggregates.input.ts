import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspHousingTierKindWithAggregatesFilter } from '../prisma/enum-csp-housing-tier-kind-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspHousingTierScalarWhereWithAggregatesInput {

    @Field(() => [CspHousingTierScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspHousingTierScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingTierScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspHousingTierScalarWhereWithAggregatesInput>;

    @Field(() => [CspHousingTierScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspHousingTierScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    dayroomId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => EnumCspHousingTierKindWithAggregatesFilter, {nullable:true})
    tierKind?: EnumCspHousingTierKindWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;
}
