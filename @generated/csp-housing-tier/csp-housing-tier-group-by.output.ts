import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspHousingTierKind } from '../prisma/csp-housing-tier-kind.enum';
import { Int } from '@nestjs/graphql';
import { CspHousingTierCountAggregate } from './csp-housing-tier-count-aggregate.output';
import { CspHousingTierAvgAggregate } from './csp-housing-tier-avg-aggregate.output';
import { CspHousingTierSumAggregate } from './csp-housing-tier-sum-aggregate.output';
import { CspHousingTierMinAggregate } from './csp-housing-tier-min-aggregate.output';
import { CspHousingTierMaxAggregate } from './csp-housing-tier-max-aggregate.output';

@ObjectType()
export class CspHousingTierGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    dayroomId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspHousingTierKind, {nullable:false})
    tierKind!: keyof typeof CspHousingTierKind;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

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
