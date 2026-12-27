import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventWhereInput } from './csp-deescalation-request-event-where.input';

@InputType()
export class CspDeescalationRequestEventListRelationFilter {

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    every?: CspDeescalationRequestEventWhereInput;

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    some?: CspDeescalationRequestEventWhereInput;

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    none?: CspDeescalationRequestEventWhereInput;
}
