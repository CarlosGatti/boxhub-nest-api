import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingPodCountAggregate } from './csp-housing-pod-count-aggregate.output';
import { CspHousingPodAvgAggregate } from './csp-housing-pod-avg-aggregate.output';
import { CspHousingPodSumAggregate } from './csp-housing-pod-sum-aggregate.output';
import { CspHousingPodMinAggregate } from './csp-housing-pod-min-aggregate.output';
import { CspHousingPodMaxAggregate } from './csp-housing-pod-max-aggregate.output';

@ObjectType()
export class CspHousingPodGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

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
