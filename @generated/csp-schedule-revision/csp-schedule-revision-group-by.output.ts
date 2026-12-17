import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from '../prisma/csp-schedule-revision-status.enum';
import { CspScheduleRevisionCountAggregate } from './csp-schedule-revision-count-aggregate.output';
import { CspScheduleRevisionAvgAggregate } from './csp-schedule-revision-avg-aggregate.output';
import { CspScheduleRevisionSumAggregate } from './csp-schedule-revision-sum-aggregate.output';
import { CspScheduleRevisionMinAggregate } from './csp-schedule-revision-min-aggregate.output';
import { CspScheduleRevisionMaxAggregate } from './csp-schedule-revision-max-aggregate.output';

@ObjectType()
export class CspScheduleRevisionGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    scheduleMonthId!: string;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => CspScheduleRevisionStatus, {nullable:false})
    status!: keyof typeof CspScheduleRevisionStatus;

    @Field(() => Int, {nullable:false})
    lockVersion!: number;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => String, {nullable:true})
    publishReason?: string;

    @Field(() => String, {nullable:true})
    parentRevisionId?: string;

    @Field(() => String, {nullable:true})
    correctionNote?: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspScheduleRevisionCountAggregate, {nullable:true})
    _count?: CspScheduleRevisionCountAggregate;

    @Field(() => CspScheduleRevisionAvgAggregate, {nullable:true})
    _avg?: CspScheduleRevisionAvgAggregate;

    @Field(() => CspScheduleRevisionSumAggregate, {nullable:true})
    _sum?: CspScheduleRevisionSumAggregate;

    @Field(() => CspScheduleRevisionMinAggregate, {nullable:true})
    _min?: CspScheduleRevisionMinAggregate;

    @Field(() => CspScheduleRevisionMaxAggregate, {nullable:true})
    _max?: CspScheduleRevisionMaxAggregate;
}
