import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestEventCountAggregate } from './csp-deescalation-request-event-count-aggregate.output';
import { CspDeescalationRequestEventAvgAggregate } from './csp-deescalation-request-event-avg-aggregate.output';
import { CspDeescalationRequestEventSumAggregate } from './csp-deescalation-request-event-sum-aggregate.output';
import { CspDeescalationRequestEventMinAggregate } from './csp-deescalation-request-event-min-aggregate.output';
import { CspDeescalationRequestEventMaxAggregate } from './csp-deescalation-request-event-max-aggregate.output';

@ObjectType()
export class CspDeescalationRequestEventGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    requestId!: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    fromStatus?: keyof typeof CspDeescalationStatus;

    @Field(() => CspDeescalationStatus, {nullable:false})
    toStatus!: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Date, {nullable:false})
    occurredAt!: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspDeescalationRequestEventCountAggregate, {nullable:true})
    _count?: CspDeescalationRequestEventCountAggregate;

    @Field(() => CspDeescalationRequestEventAvgAggregate, {nullable:true})
    _avg?: CspDeescalationRequestEventAvgAggregate;

    @Field(() => CspDeescalationRequestEventSumAggregate, {nullable:true})
    _sum?: CspDeescalationRequestEventSumAggregate;

    @Field(() => CspDeescalationRequestEventMinAggregate, {nullable:true})
    _min?: CspDeescalationRequestEventMinAggregate;

    @Field(() => CspDeescalationRequestEventMaxAggregate, {nullable:true})
    _max?: CspDeescalationRequestEventMaxAggregate;
}
