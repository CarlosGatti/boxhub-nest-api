import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateUpdateManyMutationInput } from './csp-inmate-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@ArgsType()
export class UpdateManyCspInmateArgs {

    @Field(() => CspInmateUpdateManyMutationInput, {nullable:false})
    @Type(() => CspInmateUpdateManyMutationInput)
    data!: CspInmateUpdateManyMutationInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;
}
