import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCountAggregate } from './csp-deescalation-request-event-count-aggregate.output';
import { CspDeescalationRequestEventAvgAggregate } from './csp-deescalation-request-event-avg-aggregate.output';
import { CspDeescalationRequestEventSumAggregate } from './csp-deescalation-request-event-sum-aggregate.output';
import { CspDeescalationRequestEventMinAggregate } from './csp-deescalation-request-event-min-aggregate.output';
import { CspDeescalationRequestEventMaxAggregate } from './csp-deescalation-request-event-max-aggregate.output';

@ObjectType()
export class AggregateCspDeescalationRequestEvent {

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
