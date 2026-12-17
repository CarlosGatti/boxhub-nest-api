import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleMonthCountAggregate } from './csp-schedule-month-count-aggregate.output';
import { CspScheduleMonthAvgAggregate } from './csp-schedule-month-avg-aggregate.output';
import { CspScheduleMonthSumAggregate } from './csp-schedule-month-sum-aggregate.output';
import { CspScheduleMonthMinAggregate } from './csp-schedule-month-min-aggregate.output';
import { CspScheduleMonthMaxAggregate } from './csp-schedule-month-max-aggregate.output';

@ObjectType()
export class CspScheduleMonthGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    year!: number;

    @Field(() => Int, {nullable:false})
    month!: number;

    @Field(() => String, {nullable:true})
    publishedRevisionId?: string;

    @Field(() => CspScheduleMonthCountAggregate, {nullable:true})
    _count?: CspScheduleMonthCountAggregate;

    @Field(() => CspScheduleMonthAvgAggregate, {nullable:true})
    _avg?: CspScheduleMonthAvgAggregate;

    @Field(() => CspScheduleMonthSumAggregate, {nullable:true})
    _sum?: CspScheduleMonthSumAggregate;

    @Field(() => CspScheduleMonthMinAggregate, {nullable:true})
    _min?: CspScheduleMonthMinAggregate;

    @Field(() => CspScheduleMonthMaxAggregate, {nullable:true})
    _max?: CspScheduleMonthMaxAggregate;
}
