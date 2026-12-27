import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileCreateInput } from './csp-display-profile-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspDisplayProfileArgs {

    @Field(() => CspDisplayProfileCreateInput, {nullable:false})
    @Type(() => CspDisplayProfileCreateInput)
    data!: CspDisplayProfileCreateInput;
}
