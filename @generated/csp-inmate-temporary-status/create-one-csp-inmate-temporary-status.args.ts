import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCreateInput } from './csp-inmate-temporary-status-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspInmateTemporaryStatusArgs {

    @Field(() => CspInmateTemporaryStatusCreateInput, {nullable:false})
    @Type(() => CspInmateTemporaryStatusCreateInput)
    data!: CspInmateTemporaryStatusCreateInput;
}
