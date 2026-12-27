import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodUpdateManyMutationInput } from './csp-housing-pod-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';

@ArgsType()
export class UpdateManyCspHousingPodArgs {

    @Field(() => CspHousingPodUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingPodUpdateManyMutationInput)
    data!: CspHousingPodUpdateManyMutationInput;

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;
}
