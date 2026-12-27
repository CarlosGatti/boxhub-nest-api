import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileScalarWhereInput } from './csp-display-profile-scalar-where.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileUpdateManyMutationInput } from './csp-display-profile-update-many-mutation.input';

@InputType()
export class CspDisplayProfileUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspDisplayProfileScalarWhereInput, {nullable:false})
    @Type(() => CspDisplayProfileScalarWhereInput)
    where!: CspDisplayProfileScalarWhereInput;

    @Field(() => CspDisplayProfileUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDisplayProfileUpdateManyMutationInput)
    data!: CspDisplayProfileUpdateManyMutationInput;
}
