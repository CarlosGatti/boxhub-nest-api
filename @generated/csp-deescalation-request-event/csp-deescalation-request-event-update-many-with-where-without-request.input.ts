import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventScalarWhereInput } from './csp-deescalation-request-event-scalar-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventUpdateManyMutationInput } from './csp-deescalation-request-event-update-many-mutation.input';

@InputType()
export class CspDeescalationRequestEventUpdateManyWithWhereWithoutRequestInput {

    @Field(() => CspDeescalationRequestEventScalarWhereInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventScalarWhereInput)
    where!: CspDeescalationRequestEventScalarWhereInput;

    @Field(() => CspDeescalationRequestEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateManyMutationInput)
    data!: CspDeescalationRequestEventUpdateManyMutationInput;
}
