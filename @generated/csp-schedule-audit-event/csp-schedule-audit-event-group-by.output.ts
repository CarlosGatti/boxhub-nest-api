import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleAuditEventCountAggregate } from './csp-schedule-audit-event-count-aggregate.output';
import { CspScheduleAuditEventAvgAggregate } from './csp-schedule-audit-event-avg-aggregate.output';
import { CspScheduleAuditEventSumAggregate } from './csp-schedule-audit-event-sum-aggregate.output';
import { CspScheduleAuditEventMinAggregate } from './csp-schedule-audit-event-min-aggregate.output';
import { CspScheduleAuditEventMaxAggregate } from './csp-schedule-audit-event-max-aggregate.output';

@ObjectType()
export class CspScheduleAuditEventGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:true})
    revisionId?: string;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => String, {nullable:false})
    action!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => CspScheduleAuditEventCountAggregate, {nullable:true})
    _count?: CspScheduleAuditEventCountAggregate;

    @Field(() => CspScheduleAuditEventAvgAggregate, {nullable:true})
    _avg?: CspScheduleAuditEventAvgAggregate;

    @Field(() => CspScheduleAuditEventSumAggregate, {nullable:true})
    _sum?: CspScheduleAuditEventSumAggregate;

    @Field(() => CspScheduleAuditEventMinAggregate, {nullable:true})
    _min?: CspScheduleAuditEventMinAggregate;

    @Field(() => CspScheduleAuditEventMaxAggregate, {nullable:true})
    _max?: CspScheduleAuditEventMaxAggregate;
}
