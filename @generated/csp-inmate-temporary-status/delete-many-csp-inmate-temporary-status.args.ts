import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusWhereInput } from './csp-inmate-temporary-status-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspInmateTemporaryStatusArgs {

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereInput)
    where?: CspInmateTemporaryStatusWhereInput;
}
