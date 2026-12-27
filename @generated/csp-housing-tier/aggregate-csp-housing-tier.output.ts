import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspHousingTierCountAggregate } from './csp-housing-tier-count-aggregate.output';
import { CspHousingTierAvgAggregate } from './csp-housing-tier-avg-aggregate.output';
import { CspHousingTierSumAggregate } from './csp-housing-tier-sum-aggregate.output';
import { CspHousingTierMinAggregate } from './csp-housing-tier-min-aggregate.output';
import { CspHousingTierMaxAggregate } from './csp-housing-tier-max-aggregate.output';

@ObjectType()
export class AggregateCspHousingTier {

    @Field(() => CspHousingTierCountAggregate, {nullable:true})
    _count?: CspHousingTierCountAggregate;

    @Field(() => CspHousingTierAvgAggregate, {nullable:true})
    _avg?: CspHousingTierAvgAggregate;

    @Field(() => CspHousingTierSumAggregate, {nullable:true})
    _sum?: CspHousingTierSumAggregate;

    @Field(() => CspHousingTierMinAggregate, {nullable:true})
    _min?: CspHousingTierMinAggregate;

    @Field(() => CspHousingTierMaxAggregate, {nullable:true})
    _max?: CspHousingTierMaxAggregate;
}
