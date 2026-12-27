import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsAuditEventCountOrderByAggregateInput } from './csp-operations-audit-event-count-order-by-aggregate.input';
import { CspOperationsAuditEventAvgOrderByAggregateInput } from './csp-operations-audit-event-avg-order-by-aggregate.input';
import { CspOperationsAuditEventMaxOrderByAggregateInput } from './csp-operations-audit-event-max-order-by-aggregate.input';
import { CspOperationsAuditEventMinOrderByAggregateInput } from './csp-operations-audit-event-min-order-by-aggregate.input';
import { CspOperationsAuditEventSumOrderByAggregateInput } from './csp-operations-audit-event-sum-order-by-aggregate.input';

@InputType()
export class CspOperationsAuditEventOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    actorUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    action?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    payload?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspOperationsAuditEventCountOrderByAggregateInput, {nullable:true})
    _count?: CspOperationsAuditEventCountOrderByAggregateInput;

    @Field(() => CspOperationsAuditEventAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspOperationsAuditEventAvgOrderByAggregateInput;

    @Field(() => CspOperationsAuditEventMaxOrderByAggregateInput, {nullable:true})
    _max?: CspOperationsAuditEventMaxOrderByAggregateInput;

    @Field(() => CspOperationsAuditEventMinOrderByAggregateInput, {nullable:true})
    _min?: CspOperationsAuditEventMinOrderByAggregateInput;

    @Field(() => CspOperationsAuditEventSumOrderByAggregateInput, {nullable:true})
    _sum?: CspOperationsAuditEventSumOrderByAggregateInput;
}
