import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspInmateArgs {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;
}
