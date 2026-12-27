import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateInput } from './csp-deescalation-request-event-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspDeescalationRequestEventArgs {

    @Field(() => CspDeescalationRequestEventCreateInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateInput)
    data!: CspDeescalationRequestEventCreateInput;
}
