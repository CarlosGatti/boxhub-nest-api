import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierKind } from './csp-housing-tier-kind.enum';
import { NestedEnumCspHousingTierKindWithAggregatesFilter } from './nested-enum-csp-housing-tier-kind-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspHousingTierKindFilter } from './nested-enum-csp-housing-tier-kind-filter.input';

@InputType()
export class EnumCspHousingTierKindWithAggregatesFilter {

    @Field(() => CspHousingTierKind, {nullable:true})
    equals?: keyof typeof CspHousingTierKind;

    @Field(() => [CspHousingTierKind], {nullable:true})
    in?: Array<keyof typeof CspHousingTierKind>;

    @Field(() => [CspHousingTierKind], {nullable:true})
    notIn?: Array<keyof typeof CspHousingTierKind>;

    @Field(() => NestedEnumCspHousingTierKindWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspHousingTierKindWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspHousingTierKindFilter, {nullable:true})
    _min?: NestedEnumCspHousingTierKindFilter;

    @Field(() => NestedEnumCspHousingTierKindFilter, {nullable:true})
    _max?: NestedEnumCspHousingTierKindFilter;
}
