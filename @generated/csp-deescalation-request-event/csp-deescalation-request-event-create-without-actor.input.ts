import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { CspDeescalationRequestCreateNestedOneWithoutEventsInput } from '../csp-deescalation-request/csp-deescalation-request-create-nested-one-without-events.input';

@InputType()
export class CspDeescalationRequestEventCreateWithoutActorInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    fromStatus?: keyof typeof CspDeescalationStatus;

    @Field(() => CspDeescalationStatus, {nullable:false})
    toStatus!: keyof typeof CspDeescalationStatus;

    @Field(() => Date, {nullable:true})
    occurredAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspDeescalationRequestCreateNestedOneWithoutEventsInput, {nullable:false})
    request!: CspDeescalationRequestCreateNestedOneWithoutEventsInput;
}
