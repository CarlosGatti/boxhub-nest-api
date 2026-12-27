import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';

@InputType()
export class CspHousingTierListRelationFilter {

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    every?: CspHousingTierWhereInput;

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    some?: CspHousingTierWhereInput;

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    none?: CspHousingTierWhereInput;
}
