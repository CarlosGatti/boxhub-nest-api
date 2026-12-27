import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionCreateInput } from './csp-porter-position-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspPorterPositionArgs {

    @Field(() => CspPorterPositionCreateInput, {nullable:false})
    @Type(() => CspPorterPositionCreateInput)
    data!: CspPorterPositionCreateInput;
}
