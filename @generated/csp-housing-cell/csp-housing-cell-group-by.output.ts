import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingCellCountAggregate } from './csp-housing-cell-count-aggregate.output';
import { CspHousingCellAvgAggregate } from './csp-housing-cell-avg-aggregate.output';
import { CspHousingCellSumAggregate } from './csp-housing-cell-sum-aggregate.output';
import { CspHousingCellMinAggregate } from './csp-housing-cell-min-aggregate.output';
import { CspHousingCellMaxAggregate } from './csp-housing-cell-max-aggregate.output';

@ObjectType()
export class CspHousingCellGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    tierId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false})
    capacity!: number;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => CspHousingCellCountAggregate, {nullable:true})
    _count?: CspHousingCellCountAggregate;

    @Field(() => CspHousingCellAvgAggregate, {nullable:true})
    _avg?: CspHousingCellAvgAggregate;

    @Field(() => CspHousingCellSumAggregate, {nullable:true})
    _sum?: CspHousingCellSumAggregate;

    @Field(() => CspHousingCellMinAggregate, {nullable:true})
    _min?: CspHousingCellMinAggregate;

    @Field(() => CspHousingCellMaxAggregate, {nullable:true})
    _max?: CspHousingCellMaxAggregate;
}
