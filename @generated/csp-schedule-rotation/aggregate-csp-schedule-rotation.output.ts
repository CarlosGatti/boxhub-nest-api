import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleRotationCountAggregate } from './csp-schedule-rotation-count-aggregate.output';
import { CspScheduleRotationAvgAggregate } from './csp-schedule-rotation-avg-aggregate.output';
import { CspScheduleRotationSumAggregate } from './csp-schedule-rotation-sum-aggregate.output';
import { CspScheduleRotationMinAggregate } from './csp-schedule-rotation-min-aggregate.output';
import { CspScheduleRotationMaxAggregate } from './csp-schedule-rotation-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleRotation {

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
