import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspHousingPodCountAggregate } from './csp-housing-pod-count-aggregate.output';
import { CspHousingPodAvgAggregate } from './csp-housing-pod-avg-aggregate.output';
import { CspHousingPodSumAggregate } from './csp-housing-pod-sum-aggregate.output';
import { CspHousingPodMinAggregate } from './csp-housing-pod-min-aggregate.output';
import { CspHousingPodMaxAggregate } from './csp-housing-pod-max-aggregate.output';

@ObjectType()
export class AggregateCspHousingPod {

    @Field(() => CspHousingPodCountAggregate, {nullable:true})
    _count?: CspHousingPodCountAggregate;

    @Field(() => CspHousingPodAvgAggregate, {nullable:true})
    _avg?: CspHousingPodAvgAggregate;

    @Field(() => CspHousingPodSumAggregate, {nullable:true})
    _sum?: CspHousingPodSumAggregate;

    @Field(() => CspHousingPodMinAggregate, {nullable:true})
    _min?: CspHousingPodMinAggregate;

    @Field(() => CspHousingPodMaxAggregate, {nullable:true})
    _max?: CspHousingPodMaxAggregate;
}
