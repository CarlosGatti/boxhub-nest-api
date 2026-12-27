import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';

@InputType()
export class CspDeescalationRequestRelationFilter {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    is?: CspDeescalationRequestWhereInput;

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    isNot?: CspDeescalationRequestWhereInput;
}
