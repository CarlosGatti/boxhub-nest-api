import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroomCountAggregate } from './csp-housing-dayroom-count-aggregate.output';
import { CspHousingDayroomAvgAggregate } from './csp-housing-dayroom-avg-aggregate.output';
import { CspHousingDayroomSumAggregate } from './csp-housing-dayroom-sum-aggregate.output';
import { CspHousingDayroomMinAggregate } from './csp-housing-dayroom-min-aggregate.output';
import { CspHousingDayroomMaxAggregate } from './csp-housing-dayroom-max-aggregate.output';

@ObjectType()
export class CspHousingDayroomGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    podId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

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
