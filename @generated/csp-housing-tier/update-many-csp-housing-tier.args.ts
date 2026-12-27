import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierUpdateManyMutationInput } from './csp-housing-tier-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';

@ArgsType()
export class UpdateManyCspHousingTierArgs {

    @Field(() => CspHousingTierUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingTierUpdateManyMutationInput)
    data!: CspHousingTierUpdateManyMutationInput;

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    @Type(() => CspHousingTierWhereInput)
    where?: CspHousingTierWhereInput;
}
