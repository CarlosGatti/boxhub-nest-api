import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventUpdateManyMutationInput } from './csp-deescalation-request-event-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventWhereInput } from './csp-deescalation-request-event-where.input';

@ArgsType()
export class UpdateManyCspDeescalationRequestEventArgs {

    @Field(() => CspDeescalationRequestEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateManyMutationInput)
    data!: CspDeescalationRequestEventUpdateManyMutationInput;

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereInput)
    where?: CspDeescalationRequestEventWhereInput;
}
