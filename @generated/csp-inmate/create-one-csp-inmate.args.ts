import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateCreateInput } from './csp-inmate-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspInmateArgs {

    @Field(() => CspInmateCreateInput, {nullable:false})
    @Type(() => CspInmateCreateInput)
    data!: CspInmateCreateInput;
}
