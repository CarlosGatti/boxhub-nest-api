import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateManyInmateInput } from './csp-deescalation-request-create-many-inmate.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestCreateManyInmateInputEnvelope {

    @Field(() => [CspDeescalationRequestCreateManyInmateInput], {nullable:false})
    @Type(() => CspDeescalationRequestCreateManyInmateInput)
    data!: Array<CspDeescalationRequestCreateManyInmateInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
