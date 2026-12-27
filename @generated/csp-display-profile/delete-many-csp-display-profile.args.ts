import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspDisplayProfileArgs {

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereInput)
    where?: CspDisplayProfileWhereInput;
}
