import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterPositionCountAggregate } from './csp-porter-position-count-aggregate.output';
import { CspPorterPositionAvgAggregate } from './csp-porter-position-avg-aggregate.output';
import { CspPorterPositionSumAggregate } from './csp-porter-position-sum-aggregate.output';
import { CspPorterPositionMinAggregate } from './csp-porter-position-min-aggregate.output';
import { CspPorterPositionMaxAggregate } from './csp-porter-position-max-aggregate.output';

@ObjectType()
export class AggregateCspPorterPosition {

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
