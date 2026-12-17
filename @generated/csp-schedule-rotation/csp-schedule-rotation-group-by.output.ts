import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Int } from '@nestjs/graphql';
import { CspScheduleRotationCountAggregate } from './csp-schedule-rotation-count-aggregate.output';
import { CspScheduleRotationAvgAggregate } from './csp-schedule-rotation-avg-aggregate.output';
import { CspScheduleRotationSumAggregate } from './csp-schedule-rotation-sum-aggregate.output';
import { CspScheduleRotationMinAggregate } from './csp-schedule-rotation-min-aggregate.output';
import { CspScheduleRotationMaxAggregate } from './csp-schedule-rotation-max-aggregate.output';

@ObjectType()
export class CspScheduleRotationGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:true})
    teamId?: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Date, {nullable:false})
    anchorDate!: Date | string;

    @Field(() => GraphQLJSON, {nullable:false})
    pattern!: any;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date | string;

    @Field(() => Date, {nullable:true})
    effectiveTo?: Date | string;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => CspScheduleRotationCountAggregate, {nullable:true})
    _count?: CspScheduleRotationCountAggregate;

    @Field(() => CspScheduleRotationAvgAggregate, {nullable:true})
    _avg?: CspScheduleRotationAvgAggregate;

    @Field(() => CspScheduleRotationSumAggregate, {nullable:true})
    _sum?: CspScheduleRotationSumAggregate;

    @Field(() => CspScheduleRotationMinAggregate, {nullable:true})
    _min?: CspScheduleRotationMinAggregate;

    @Field(() => CspScheduleRotationMaxAggregate, {nullable:true})
    _max?: CspScheduleRotationMaxAggregate;
}
