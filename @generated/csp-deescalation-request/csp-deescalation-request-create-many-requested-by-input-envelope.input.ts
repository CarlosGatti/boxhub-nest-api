import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateManyRequestedByInput } from './csp-deescalation-request-create-many-requested-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestCreateManyRequestedByInputEnvelope {

    @Field(() => [CspDeescalationRequestCreateManyRequestedByInput], {nullable:false})
    @Type(() => CspDeescalationRequestCreateManyRequestedByInput)
    data!: Array<CspDeescalationRequestCreateManyRequestedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
