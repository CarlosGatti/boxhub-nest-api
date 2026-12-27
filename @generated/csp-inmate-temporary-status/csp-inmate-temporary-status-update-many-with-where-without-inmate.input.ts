import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusScalarWhereInput } from './csp-inmate-temporary-status-scalar-where.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusUpdateManyMutationInput } from './csp-inmate-temporary-status-update-many-mutation.input';

@InputType()
export class CspInmateTemporaryStatusUpdateManyWithWhereWithoutInmateInput {

    @Field(() => CspInmateTemporaryStatusScalarWhereInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusScalarWhereInput)
    where!: CspInmateTemporaryStatusScalarWhereInput;

    @Field(() => CspInmateTemporaryStatusUpdateManyMutationInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusUpdateManyMutationInput)
    data!: CspInmateTemporaryStatusUpdateManyMutationInput;
}
