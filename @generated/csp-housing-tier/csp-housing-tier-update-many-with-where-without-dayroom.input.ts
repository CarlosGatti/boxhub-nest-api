import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierScalarWhereInput } from './csp-housing-tier-scalar-where.input';
import { Type } from 'class-transformer';
import { CspHousingTierUpdateManyMutationInput } from './csp-housing-tier-update-many-mutation.input';

@InputType()
export class CspHousingTierUpdateManyWithWhereWithoutDayroomInput {

    @Field(() => CspHousingTierScalarWhereInput, {nullable:false})
    @Type(() => CspHousingTierScalarWhereInput)
    where!: CspHousingTierScalarWhereInput;

    @Field(() => CspHousingTierUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingTierUpdateManyMutationInput)
    data!: CspHousingTierUpdateManyMutationInput;
}
