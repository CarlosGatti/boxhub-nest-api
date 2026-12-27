import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierCreateInput } from './csp-housing-tier-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspHousingTierArgs {

    @Field(() => CspHousingTierCreateInput, {nullable:false})
    @Type(() => CspHousingTierCreateInput)
    data!: CspHousingTierCreateInput;
}
