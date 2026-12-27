import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspDeescalationRequestEventUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    requestId!: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    fromStatus?: keyof typeof CspDeescalationStatus;

    @Field(() => CspDeescalationStatus, {nullable:false})
    toStatus!: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Date, {nullable:true})
    occurredAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;
}
