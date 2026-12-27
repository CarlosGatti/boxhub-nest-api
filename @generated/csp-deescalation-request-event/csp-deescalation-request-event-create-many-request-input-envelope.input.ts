import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateManyRequestInput } from './csp-deescalation-request-event-create-many-request.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestEventCreateManyRequestInputEnvelope {

    @Field(() => [CspDeescalationRequestEventCreateManyRequestInput], {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateManyRequestInput)
    data!: Array<CspDeescalationRequestEventCreateManyRequestInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
