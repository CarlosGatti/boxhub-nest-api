import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspDeescalationRequestEventMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    requestId?: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    fromStatus?: keyof typeof CspDeescalationStatus;

    @Field(() => CspDeescalationStatus, {nullable:true})
    toStatus?: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:true})
    actorUserId?: number;

    @Field(() => Date, {nullable:true})
    occurredAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;
}
