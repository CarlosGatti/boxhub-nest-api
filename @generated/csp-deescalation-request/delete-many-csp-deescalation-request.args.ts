import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspDeescalationRequestArgs {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;
}
