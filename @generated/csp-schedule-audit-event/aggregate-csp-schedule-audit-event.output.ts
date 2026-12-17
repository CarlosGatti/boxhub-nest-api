import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleAuditEventCountAggregate } from './csp-schedule-audit-event-count-aggregate.output';
import { CspScheduleAuditEventAvgAggregate } from './csp-schedule-audit-event-avg-aggregate.output';
import { CspScheduleAuditEventSumAggregate } from './csp-schedule-audit-event-sum-aggregate.output';
import { CspScheduleAuditEventMinAggregate } from './csp-schedule-audit-event-min-aggregate.output';
import { CspScheduleAuditEventMaxAggregate } from './csp-schedule-audit-event-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleAuditEvent {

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
