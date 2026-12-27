import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestScalarWhereInput } from './csp-deescalation-request-scalar-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestUpdateManyMutationInput } from './csp-deescalation-request-update-many-mutation.input';

@InputType()
export class CspDeescalationRequestUpdateManyWithWhereWithoutRequestedByInput {

    @Field(() => CspDeescalationRequestScalarWhereInput, {nullable:false})
    @Type(() => CspDeescalationRequestScalarWhereInput)
    where!: CspDeescalationRequestScalarWhereInput;

    @Field(() => CspDeescalationRequestUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateManyMutationInput)
    data!: CspDeescalationRequestUpdateManyMutationInput;
}
