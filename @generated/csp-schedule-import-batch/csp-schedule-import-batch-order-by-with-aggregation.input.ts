import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleImportBatchCountOrderByAggregateInput } from './csp-schedule-import-batch-count-order-by-aggregate.input';
import { CspScheduleImportBatchMaxOrderByAggregateInput } from './csp-schedule-import-batch-max-order-by-aggregate.input';
import { CspScheduleImportBatchMinOrderByAggregateInput } from './csp-schedule-import-batch-min-order-by-aggregate.input';

@InputType()
export class CspScheduleImportBatchOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fileSha256?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    report?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    appliedAt?: SortOrderInput;

    @Field(() => CspScheduleImportBatchCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleImportBatchCountOrderByAggregateInput;

    @Field(() => CspScheduleImportBatchMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleImportBatchMaxOrderByAggregateInput;

    @Field(() => CspScheduleImportBatchMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleImportBatchMinOrderByAggregateInput;
}
