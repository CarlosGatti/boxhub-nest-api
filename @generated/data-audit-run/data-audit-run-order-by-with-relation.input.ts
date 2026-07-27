import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditSnapshotOrderByRelationAggregateInput } from '../data-audit-snapshot/data-audit-snapshot-order-by-relation-aggregate.input';
import { DataAuditProfileOrderByRelationAggregateInput } from '../data-audit-profile/data-audit-profile-order-by-relation-aggregate.input';
import { DataAuditSchemaFieldOrderByRelationAggregateInput } from '../data-audit-schema-field/data-audit-schema-field-order-by-relation-aggregate.input';
import { DataAuditFindingOrderByRelationAggregateInput } from '../data-audit-finding/data-audit-finding-order-by-relation-aggregate.input';
import { DataAuditShareOrderByRelationAggregateInput } from '../data-audit-share/data-audit-share-order-by-relation-aggregate.input';

@InputType()
export class DataAuditRunOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    source?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    sourceBaseUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    startedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    completedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    failedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    requestedByUserId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    requestCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    agentCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lenderCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    newProfileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    changedProfileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    removedProfileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    discrepancyCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    exposureFindingCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    schemaFieldCount?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    errorMessage?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    overviewMetrics?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    contentInsights?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditSnapshotOrderByRelationAggregateInput, {nullable:true})
    snapshots?: DataAuditSnapshotOrderByRelationAggregateInput;

    @Field(() => DataAuditProfileOrderByRelationAggregateInput, {nullable:true})
    profiles?: DataAuditProfileOrderByRelationAggregateInput;

    @Field(() => DataAuditSchemaFieldOrderByRelationAggregateInput, {nullable:true})
    schemaFields?: DataAuditSchemaFieldOrderByRelationAggregateInput;

    @Field(() => DataAuditFindingOrderByRelationAggregateInput, {nullable:true})
    findings?: DataAuditFindingOrderByRelationAggregateInput;

    @Field(() => DataAuditShareOrderByRelationAggregateInput, {nullable:true})
    shares?: DataAuditShareOrderByRelationAggregateInput;
}
