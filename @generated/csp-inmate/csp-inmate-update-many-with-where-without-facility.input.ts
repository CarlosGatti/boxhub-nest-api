import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateScalarWhereInput } from './csp-inmate-scalar-where.input';
import { Type } from 'class-transformer';
import { CspInmateUpdateManyMutationInput } from './csp-inmate-update-many-mutation.input';

@InputType()
export class CspInmateUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspInmateScalarWhereInput, {nullable:false})
    @Type(() => CspInmateScalarWhereInput)
    where!: CspInmateScalarWhereInput;

    @Field(() => CspInmateUpdateManyMutationInput, {nullable:false})
    @Type(() => CspInmateUpdateManyMutationInput)
    data!: CspInmateUpdateManyMutationInput;
}
