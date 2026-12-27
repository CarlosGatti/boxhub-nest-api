import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspHousingDayroomCountAggregate } from './csp-housing-dayroom-count-aggregate.output';
import { CspHousingDayroomAvgAggregate } from './csp-housing-dayroom-avg-aggregate.output';
import { CspHousingDayroomSumAggregate } from './csp-housing-dayroom-sum-aggregate.output';
import { CspHousingDayroomMinAggregate } from './csp-housing-dayroom-min-aggregate.output';
import { CspHousingDayroomMaxAggregate } from './csp-housing-dayroom-max-aggregate.output';

@ObjectType()
export class AggregateCspHousingDayroom {

    @Field(() => CspHousingDayroomCountAggregate, {nullable:true})
    _count?: CspHousingDayroomCountAggregate;

    @Field(() => CspHousingDayroomAvgAggregate, {nullable:true})
    _avg?: CspHousingDayroomAvgAggregate;

    @Field(() => CspHousingDayroomSumAggregate, {nullable:true})
    _sum?: CspHousingDayroomSumAggregate;

    @Field(() => CspHousingDayroomMinAggregate, {nullable:true})
    _min?: CspHousingDayroomMinAggregate;

    @Field(() => CspHousingDayroomMaxAggregate, {nullable:true})
    _max?: CspHousingDayroomMaxAggregate;
}
