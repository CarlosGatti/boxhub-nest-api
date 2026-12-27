import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierKind } from './csp-housing-tier-kind.enum';

@InputType()
export class NestedEnumCspHousingTierKindFilter {

    @Field(() => CspHousingTierKind, {nullable:true})
    equals?: keyof typeof CspHousingTierKind;

    @Field(() => [CspHousingTierKind], {nullable:true})
    in?: Array<keyof typeof CspHousingTierKind>;

    @Field(() => [CspHousingTierKind], {nullable:true})
    notIn?: Array<keyof typeof CspHousingTierKind>;

    @Field(() => NestedEnumCspHousingTierKindFilter, {nullable:true})
    not?: NestedEnumCspHousingTierKindFilter;
}
