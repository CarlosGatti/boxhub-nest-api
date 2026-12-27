import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestUpdateManyMutationInput } from './csp-deescalation-request-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';

@ArgsType()
export class UpdateManyCspDeescalationRequestArgs {

    @Field(() => CspDeescalationRequestUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateManyMutationInput)
    data!: CspDeescalationRequestUpdateManyMutationInput;

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;
}
