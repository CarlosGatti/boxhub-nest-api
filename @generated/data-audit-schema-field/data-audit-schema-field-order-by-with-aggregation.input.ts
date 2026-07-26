import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditSchemaFieldCountOrderByAggregateInput } from './data-audit-schema-field-count-order-by-aggregate.input';
import { DataAuditSchemaFieldAvgOrderByAggregateInput } from './data-audit-schema-field-avg-order-by-aggregate.input';
import { DataAuditSchemaFieldMaxOrderByAggregateInput } from './data-audit-schema-field-max-order-by-aggregate.input';
import { DataAuditSchemaFieldMinOrderByAggregateInput } from './data-audit-schema-field-min-order-by-aggregate.input';
import { DataAuditSchemaFieldSumOrderByAggregateInput } from './data-audit-schema-field-sum-order-by-aggregate.input';

@InputType()
export class DataAuditSchemaFieldOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fieldPath?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    detectedTypes?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    occurrenceCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileCoverage?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    classification?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    expectedPublic?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    academyUseful?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    sampleValueMasked?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    notes?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditSchemaFieldCountOrderByAggregateInput, {nullable:true})
    _count?: DataAuditSchemaFieldCountOrderByAggregateInput;

    @Field(() => DataAuditSchemaFieldAvgOrderByAggregateInput, {nullable:true})
    _avg?: DataAuditSchemaFieldAvgOrderByAggregateInput;

    @Field(() => DataAuditSchemaFieldMaxOrderByAggregateInput, {nullable:true})
    _max?: DataAuditSchemaFieldMaxOrderByAggregateInput;

    @Field(() => DataAuditSchemaFieldMinOrderByAggregateInput, {nullable:true})
    _min?: DataAuditSchemaFieldMinOrderByAggregateInput;

    @Field(() => DataAuditSchemaFieldSumOrderByAggregateInput, {nullable:true})
    _sum?: DataAuditSchemaFieldSumOrderByAggregateInput;
}
