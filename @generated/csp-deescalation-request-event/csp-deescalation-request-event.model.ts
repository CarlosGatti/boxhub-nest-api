import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequest } from '../csp-deescalation-request/csp-deescalation-request.model';
import { User } from '../user/user.model';

@ObjectType()
export class CspDeescalationRequestEvent {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    requestId!: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    fromStatus!: keyof typeof CspDeescalationStatus | null;

    @Field(() => CspDeescalationStatus, {nullable:false})
    toStatus!: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Date, {nullable:false})
    occurredAt!: Date;

    @Field(() => String, {nullable:true})
    note!: string | null;

    @Field(() => CspDeescalationRequest, {nullable:false})
    request?: CspDeescalationRequest;

    @Field(() => User, {nullable:false})
    actor?: User;
}
