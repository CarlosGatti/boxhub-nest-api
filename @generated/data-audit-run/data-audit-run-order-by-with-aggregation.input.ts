import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditRunCountOrderByAggregateInput } from './data-audit-run-count-order-by-aggregate.input';
import { DataAuditRunAvgOrderByAggregateInput } from './data-audit-run-avg-order-by-aggregate.input';
import { DataAuditRunMaxOrderByAggregateInput } from './data-audit-run-max-order-by-aggregate.input';
import { DataAuditRunMinOrderByAggregateInput } from './data-audit-run-min-order-by-aggregate.input';
import { DataAuditRunSumOrderByAggregateInput } from './data-audit-run-sum-order-by-aggregate.input';

@InputType()
export class DataAuditRunOrderByWithAggregationInput {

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

    @Field(() => DataAuditRunCountOrderByAggregateInput, {nullable:true})
    _count?: DataAuditRunCountOrderByAggregateInput;

    @Field(() => DataAuditRunAvgOrderByAggregateInput, {nullable:true})
    _avg?: DataAuditRunAvgOrderByAggregateInput;

    @Field(() => DataAuditRunMaxOrderByAggregateInput, {nullable:true})
    _max?: DataAuditRunMaxOrderByAggregateInput;

    @Field(() => DataAuditRunMinOrderByAggregateInput, {nullable:true})
    _min?: DataAuditRunMinOrderByAggregateInput;

    @Field(() => DataAuditRunSumOrderByAggregateInput, {nullable:true})
    _sum?: DataAuditRunSumOrderByAggregateInput;
}
