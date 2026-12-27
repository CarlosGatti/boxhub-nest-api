import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';

@InputType()
export class CspHousingTierRelationFilter {

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    is?: CspHousingTierWhereInput;

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    isNot?: CspHousingTierWhereInput;
}
