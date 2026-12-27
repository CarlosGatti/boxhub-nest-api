import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspPorterPositionCountAggregate } from './csp-porter-position-count-aggregate.output';
import { CspPorterPositionAvgAggregate } from './csp-porter-position-avg-aggregate.output';
import { CspPorterPositionSumAggregate } from './csp-porter-position-sum-aggregate.output';
import { CspPorterPositionMinAggregate } from './csp-porter-position-min-aggregate.output';
import { CspPorterPositionMaxAggregate } from './csp-porter-position-max-aggregate.output';

@ObjectType()
export class CspPorterPositionGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => String, {nullable:true})
    administrativeAreaId?: string;

    @Field(() => Int, {nullable:false})
    maxActiveAssignments!: number;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspPorterPositionCountAggregate, {nullable:true})
    _count?: CspPorterPositionCountAggregate;

    @Field(() => CspPorterPositionAvgAggregate, {nullable:true})
    _avg?: CspPorterPositionAvgAggregate;

    @Field(() => CspPorterPositionSumAggregate, {nullable:true})
    _sum?: CspPorterPositionSumAggregate;

    @Field(() => CspPorterPositionMinAggregate, {nullable:true})
    _min?: CspPorterPositionMinAggregate;

    @Field(() => CspPorterPositionMaxAggregate, {nullable:true})
    _max?: CspPorterPositionMaxAggregate;
}
