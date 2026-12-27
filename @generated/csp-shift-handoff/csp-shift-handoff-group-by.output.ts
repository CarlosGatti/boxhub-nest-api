import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffCountAggregate } from './csp-shift-handoff-count-aggregate.output';
import { CspShiftHandoffAvgAggregate } from './csp-shift-handoff-avg-aggregate.output';
import { CspShiftHandoffSumAggregate } from './csp-shift-handoff-sum-aggregate.output';
import { CspShiftHandoffMinAggregate } from './csp-shift-handoff-min-aggregate.output';
import { CspShiftHandoffMaxAggregate } from './csp-shift-handoff-max-aggregate.output';

@ObjectType()
export class CspShiftHandoffGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    fromShiftCode!: string;

    @Field(() => String, {nullable:false})
    toShiftCode!: string;

    @Field(() => Date, {nullable:false})
    handoffAt!: Date | string;

    @Field(() => Int, {nullable:true})
    acknowledgedByUserId?: number;

    @Field(() => Date, {nullable:true})
    acknowledgedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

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
