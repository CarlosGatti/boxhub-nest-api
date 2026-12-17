import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventOrderByWithAggregationInput } from './csp-schedule-audit-event-order-by-with-aggregation.input';
import { CspScheduleAuditEventScalarFieldEnum } from './csp-schedule-audit-event-scalar-field.enum';
import { CspScheduleAuditEventScalarWhereWithAggregatesInput } from './csp-schedule-audit-event-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAuditEventCountAggregateInput } from './csp-schedule-audit-event-count-aggregate.input';
import { CspScheduleAuditEventAvgAggregateInput } from './csp-schedule-audit-event-avg-aggregate.input';
import { CspScheduleAuditEventSumAggregateInput } from './csp-schedule-audit-event-sum-aggregate.input';
import { CspScheduleAuditEventMinAggregateInput } from './csp-schedule-audit-event-min-aggregate.input';
import { CspScheduleAuditEventMaxAggregateInput } from './csp-schedule-audit-event-max-aggregate.input';

@ArgsType()
export class CspScheduleAuditEventGroupByArgs {

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    @Type(() => CspScheduleAuditEventWhereInput)
    where?: CspScheduleAuditEventWhereInput;

    @Field(() => [CspScheduleAuditEventOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleAuditEventOrderByWithAggregationInput>;

    @Field(() => [CspScheduleAuditEventScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleAuditEventScalarFieldEnum>;

    @Field(() => CspScheduleAuditEventScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleAuditEventScalarWhereWithAggregatesInput;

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
