import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateInput } from './csp-deescalation-request-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspDeescalationRequestArgs {

    @Field(() => CspDeescalationRequestCreateInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateInput)
    data!: CspDeescalationRequestCreateInput;
}
