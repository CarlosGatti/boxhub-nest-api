import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestUpdateWithoutEventsInput } from './csp-deescalation-request-update-without-events.input';

@InputType()
export class CspDeescalationRequestUpdateToOneWithWhereWithoutEventsInput {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;

    @Field(() => CspDeescalationRequestUpdateWithoutEventsInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateWithoutEventsInput)
    data!: CspDeescalationRequestUpdateWithoutEventsInput;
}
