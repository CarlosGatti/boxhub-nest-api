import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierCreateManyInput } from './csp-housing-tier-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspHousingTierArgs {

    @Field(() => [CspHousingTierCreateManyInput], {nullable:false})
    @Type(() => CspHousingTierCreateManyInput)
    data!: Array<CspHousingTierCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
