import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspHousingTierArgs {

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    @Type(() => CspHousingTierWhereInput)
    where?: CspHousingTierWhereInput;
}
