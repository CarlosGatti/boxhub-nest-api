import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditSnapshotCountOrderByAggregateInput } from './data-audit-snapshot-count-order-by-aggregate.input';
import { DataAuditSnapshotAvgOrderByAggregateInput } from './data-audit-snapshot-avg-order-by-aggregate.input';
import { DataAuditSnapshotMaxOrderByAggregateInput } from './data-audit-snapshot-max-order-by-aggregate.input';
import { DataAuditSnapshotMinOrderByAggregateInput } from './data-audit-snapshot-min-order-by-aggregate.input';
import { DataAuditSnapshotSumOrderByAggregateInput } from './data-audit-snapshot-sum-order-by-aggregate.input';

@InputType()
export class DataAuditSnapshotOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceEndpoint?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    sourceRecordId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    sourceRecordType?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    payloadHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    rawPayload?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fetchedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => DataAuditSnapshotCountOrderByAggregateInput, {nullable:true})
    _count?: DataAuditSnapshotCountOrderByAggregateInput;

    @Field(() => DataAuditSnapshotAvgOrderByAggregateInput, {nullable:true})
    _avg?: DataAuditSnapshotAvgOrderByAggregateInput;

    @Field(() => DataAuditSnapshotMaxOrderByAggregateInput, {nullable:true})
    _max?: DataAuditSnapshotMaxOrderByAggregateInput;

    @Field(() => DataAuditSnapshotMinOrderByAggregateInput, {nullable:true})
    _min?: DataAuditSnapshotMinOrderByAggregateInput;

    @Field(() => DataAuditSnapshotSumOrderByAggregateInput, {nullable:true})
    _sum?: DataAuditSnapshotSumOrderByAggregateInput;
}
