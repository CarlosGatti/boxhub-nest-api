import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodScalarWhereInput } from './csp-housing-pod-scalar-where.input';
import { Type } from 'class-transformer';
import { CspHousingPodUpdateManyMutationInput } from './csp-housing-pod-update-many-mutation.input';

@InputType()
export class CspHousingPodUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspHousingPodScalarWhereInput, {nullable:false})
    @Type(() => CspHousingPodScalarWhereInput)
    where!: CspHousingPodScalarWhereInput;

    @Field(() => CspHousingPodUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingPodUpdateManyMutationInput)
    data!: CspHousingPodUpdateManyMutationInput;
}
