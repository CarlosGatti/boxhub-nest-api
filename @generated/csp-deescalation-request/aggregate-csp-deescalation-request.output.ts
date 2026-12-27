import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDeescalationRequestCountAggregate } from './csp-deescalation-request-count-aggregate.output';
import { CspDeescalationRequestAvgAggregate } from './csp-deescalation-request-avg-aggregate.output';
import { CspDeescalationRequestSumAggregate } from './csp-deescalation-request-sum-aggregate.output';
import { CspDeescalationRequestMinAggregate } from './csp-deescalation-request-min-aggregate.output';
import { CspDeescalationRequestMaxAggregate } from './csp-deescalation-request-max-aggregate.output';

@ObjectType()
export class AggregateCspDeescalationRequest {

    @Field(() => CspDeescalationRequestCountAggregate, {nullable:true})
    _count?: CspDeescalationRequestCountAggregate;

    @Field(() => CspDeescalationRequestAvgAggregate, {nullable:true})
    _avg?: CspDeescalationRequestAvgAggregate;

    @Field(() => CspDeescalationRequestSumAggregate, {nullable:true})
    _sum?: CspDeescalationRequestSumAggregate;

    @Field(() => CspDeescalationRequestMinAggregate, {nullable:true})
    _min?: CspDeescalationRequestMinAggregate;

    @Field(() => CspDeescalationRequestMaxAggregate, {nullable:true})
    _max?: CspDeescalationRequestMaxAggregate;
}
