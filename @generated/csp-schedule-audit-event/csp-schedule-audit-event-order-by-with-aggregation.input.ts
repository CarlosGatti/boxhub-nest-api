import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleAuditEventCountOrderByAggregateInput } from './csp-schedule-audit-event-count-order-by-aggregate.input';
import { CspScheduleAuditEventAvgOrderByAggregateInput } from './csp-schedule-audit-event-avg-order-by-aggregate.input';
import { CspScheduleAuditEventMaxOrderByAggregateInput } from './csp-schedule-audit-event-max-order-by-aggregate.input';
import { CspScheduleAuditEventMinOrderByAggregateInput } from './csp-schedule-audit-event-min-order-by-aggregate.input';
import { CspScheduleAuditEventSumOrderByAggregateInput } from './csp-schedule-audit-event-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleAuditEventOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    revisionId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    actorUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    action?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    payload?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleAuditEventCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleAuditEventCountOrderByAggregateInput;

    @Field(() => CspScheduleAuditEventAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleAuditEventAvgOrderByAggregateInput;

    @Field(() => CspScheduleAuditEventMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleAuditEventMaxOrderByAggregateInput;

    @Field(() => CspScheduleAuditEventMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleAuditEventMinOrderByAggregateInput;

    @Field(() => CspScheduleAuditEventSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleAuditEventSumOrderByAggregateInput;
}
