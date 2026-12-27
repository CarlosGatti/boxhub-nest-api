import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierKind } from './csp-housing-tier-kind.enum';

@InputType()
export class EnumCspHousingTierKindFieldUpdateOperationsInput {

    @Field(() => CspHousingTierKind, {nullable:true})
    set?: keyof typeof CspHousingTierKind;
}
