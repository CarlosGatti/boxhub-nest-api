import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspShiftHandoffCountAggregate } from './csp-shift-handoff-count-aggregate.output';
import { CspShiftHandoffAvgAggregate } from './csp-shift-handoff-avg-aggregate.output';
import { CspShiftHandoffSumAggregate } from './csp-shift-handoff-sum-aggregate.output';
import { CspShiftHandoffMinAggregate } from './csp-shift-handoff-min-aggregate.output';
import { CspShiftHandoffMaxAggregate } from './csp-shift-handoff-max-aggregate.output';

@ObjectType()
export class AggregateCspShiftHandoff {

    @Field(() => CspShiftHandoffCountAggregate, {nullable:true})
    _count?: CspShiftHandoffCountAggregate;

    @Field(() => CspShiftHandoffAvgAggregate, {nullable:true})
    _avg?: CspShiftHandoffAvgAggregate;

    @Field(() => CspShiftHandoffSumAggregate, {nullable:true})
    _sum?: CspShiftHandoffSumAggregate;

    @Field(() => CspShiftHandoffMinAggregate, {nullable:true})
    _min?: CspShiftHandoffMinAggregate;

    @Field(() => CspShiftHandoffMaxAggregate, {nullable:true})
    _max?: CspShiftHandoffMaxAggregate;
}
