import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleReplacementCountOrderByAggregateInput } from './csp-schedule-replacement-count-order-by-aggregate.input';
import { CspScheduleReplacementMaxOrderByAggregateInput } from './csp-schedule-replacement-max-order-by-aggregate.input';
import { CspScheduleReplacementMinOrderByAggregateInput } from './csp-schedule-replacement-min-order-by-aggregate.input';

@InputType()
export class CspScheduleReplacementOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    revisionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    absenceId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    originalAssignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    coverEmployeeId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    coverAssignmentId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspScheduleReplacementCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleReplacementCountOrderByAggregateInput;

    @Field(() => CspScheduleReplacementMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleReplacementMaxOrderByAggregateInput;

    @Field(() => CspScheduleReplacementMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleReplacementMinOrderByAggregateInput;
}
