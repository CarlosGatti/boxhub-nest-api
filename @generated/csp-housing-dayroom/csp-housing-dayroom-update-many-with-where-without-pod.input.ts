import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomScalarWhereInput } from './csp-housing-dayroom-scalar-where.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomUpdateManyMutationInput } from './csp-housing-dayroom-update-many-mutation.input';

@InputType()
export class CspHousingDayroomUpdateManyWithWhereWithoutPodInput {

    @Field(() => CspHousingDayroomScalarWhereInput, {nullable:false})
    @Type(() => CspHousingDayroomScalarWhereInput)
    where!: CspHousingDayroomScalarWhereInput;

    @Field(() => CspHousingDayroomUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingDayroomUpdateManyMutationInput)
    data!: CspHousingDayroomUpdateManyMutationInput;
}
