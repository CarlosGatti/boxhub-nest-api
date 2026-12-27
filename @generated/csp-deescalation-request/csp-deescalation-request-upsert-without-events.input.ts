import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestUpdateWithoutEventsInput } from './csp-deescalation-request-update-without-events.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutEventsInput } from './csp-deescalation-request-create-without-events.input';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';

@InputType()
export class CspDeescalationRequestUpsertWithoutEventsInput {

    @Field(() => CspDeescalationRequestUpdateWithoutEventsInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateWithoutEventsInput)
    update!: CspDeescalationRequestUpdateWithoutEventsInput;

    @Field(() => CspDeescalationRequestCreateWithoutEventsInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutEventsInput)
    create!: CspDeescalationRequestCreateWithoutEventsInput;

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;
}
