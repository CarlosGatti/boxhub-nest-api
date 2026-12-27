import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspDisplaySessionArgs {

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    @Type(() => CspDisplaySessionWhereInput)
    where?: CspDisplaySessionWhereInput;
}
