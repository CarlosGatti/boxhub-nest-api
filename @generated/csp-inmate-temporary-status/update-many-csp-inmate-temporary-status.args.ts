import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusUpdateManyMutationInput } from './csp-inmate-temporary-status-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusWhereInput } from './csp-inmate-temporary-status-where.input';

@ArgsType()
export class UpdateManyCspInmateTemporaryStatusArgs {

    @Field(() => CspInmateTemporaryStatusUpdateManyMutationInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusUpdateManyMutationInput)
    data!: CspInmateTemporaryStatusUpdateManyMutationInput;

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereInput)
    where?: CspInmateTemporaryStatusWhereInput;
}
