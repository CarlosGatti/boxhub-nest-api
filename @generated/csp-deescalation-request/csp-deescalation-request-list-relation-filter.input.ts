import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';

@InputType()
export class CspDeescalationRequestListRelationFilter {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    every?: CspDeescalationRequestWhereInput;

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    some?: CspDeescalationRequestWhereInput;

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    none?: CspDeescalationRequestWhereInput;
}
