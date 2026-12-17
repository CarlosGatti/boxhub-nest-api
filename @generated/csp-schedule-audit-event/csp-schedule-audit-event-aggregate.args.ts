import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventOrderByWithRelationInput } from './csp-schedule-audit-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAuditEventCountAggregateInput } from './csp-schedule-audit-event-count-aggregate.input';
import { CspScheduleAuditEventAvgAggregateInput } from './csp-schedule-audit-event-avg-aggregate.input';
import { CspScheduleAuditEventSumAggregateInput } from './csp-schedule-audit-event-sum-aggregate.input';
import { CspScheduleAuditEventMinAggregateInput } from './csp-schedule-audit-event-min-aggregate.input';
import { CspScheduleAuditEventMaxAggregateInput } from './csp-schedule-audit-event-max-aggregate.input';

@ArgsType()
export class CspScheduleAuditEventAggregateArgs {

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    @Type(() => CspScheduleAuditEventWhereInput)
    where?: CspScheduleAuditEventWhereInput;

    @Field(() => [CspScheduleAuditEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleAuditEventOrderByWithRelationInput>;

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleAuditEventCountAggregateInput, {nullable:true})
    _count?: CspScheduleAuditEventCountAggregateInput;

    @Field(() => CspScheduleAuditEventAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleAuditEventAvgAggregateInput;

    @Field(() => CspScheduleAuditEventSumAggregateInput, {nullable:true})
    _sum?: CspScheduleAuditEventSumAggregateInput;

    @Field(() => CspScheduleAuditEventMinAggregateInput, {nullable:true})
    _min?: CspScheduleAuditEventMinAggregateInput;

    @Field(() => CspScheduleAuditEventMaxAggregateInput, {nullable:true})
    _max?: CspScheduleAuditEventMaxAggregateInput;
}
