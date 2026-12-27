import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionCreateInput } from './csp-display-session-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspDisplaySessionArgs {

    @Field(() => CspDisplaySessionCreateInput, {nullable:false})
    @Type(() => CspDisplaySessionCreateInput)
    data!: CspDisplaySessionCreateInput;
}
