import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierCreateManyDayroomInput } from './csp-housing-tier-create-many-dayroom.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingTierCreateManyDayroomInputEnvelope {

    @Field(() => [CspHousingTierCreateManyDayroomInput], {nullable:false})
    @Type(() => CspHousingTierCreateManyDayroomInput)
    data!: Array<CspHousingTierCreateManyDayroomInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
