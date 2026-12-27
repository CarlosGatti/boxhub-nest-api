import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventWhereInput } from './csp-deescalation-request-event-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspDeescalationRequestEventArgs {

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereInput)
    where?: CspDeescalationRequestEventWhereInput;
}
