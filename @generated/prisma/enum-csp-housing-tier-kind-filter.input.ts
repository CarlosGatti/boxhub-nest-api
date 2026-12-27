import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierKind } from './csp-housing-tier-kind.enum';
import { NestedEnumCspHousingTierKindFilter } from './nested-enum-csp-housing-tier-kind-filter.input';

@InputType()
export class EnumCspHousingTierKindFilter {

    @Field(() => CspHousingTierKind, {nullable:true})
    equals?: keyof typeof CspHousingTierKind;

    @Field(() => [CspHousingTierKind], {nullable:true})
    in?: Array<keyof typeof CspHousingTierKind>;

    @Field(() => [CspHousingTierKind], {nullable:true})
    notIn?: Array<keyof typeof CspHousingTierKind>;

    @Field(() => NestedEnumCspHousingTierKindFilter, {nullable:true})
    not?: NestedEnumCspHousingTierKindFilter;
}
