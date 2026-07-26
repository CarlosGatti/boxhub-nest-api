import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditFindingCountOrderByAggregateInput } from './data-audit-finding-count-order-by-aggregate.input';
import { DataAuditFindingAvgOrderByAggregateInput } from './data-audit-finding-avg-order-by-aggregate.input';
import { DataAuditFindingMaxOrderByAggregateInput } from './data-audit-finding-max-order-by-aggregate.input';
import { DataAuditFindingMinOrderByAggregateInput } from './data-audit-finding-min-order-by-aggregate.input';
import { DataAuditFindingSumOrderByAggregateInput } from './data-audit-finding-sum-order-by-aggregate.input';

@InputType()
export class DataAuditFindingOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    profileId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    category?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    severity?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    ruleCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    title?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    description?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    fieldPath?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    expectedValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    actualValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    evidence?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    recommendation?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewNote?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditFindingCountOrderByAggregateInput, {nullable:true})
    _count?: DataAuditFindingCountOrderByAggregateInput;

    @Field(() => DataAuditFindingAvgOrderByAggregateInput, {nullable:true})
    _avg?: DataAuditFindingAvgOrderByAggregateInput;

    @Field(() => DataAuditFindingMaxOrderByAggregateInput, {nullable:true})
    _max?: DataAuditFindingMaxOrderByAggregateInput;

    @Field(() => DataAuditFindingMinOrderByAggregateInput, {nullable:true})
    _min?: DataAuditFindingMinOrderByAggregateInput;

    @Field(() => DataAuditFindingSumOrderByAggregateInput, {nullable:true})
    _sum?: DataAuditFindingSumOrderByAggregateInput;
}
