import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleRotationCountOrderByAggregateInput } from './csp-schedule-rotation-count-order-by-aggregate.input';
import { CspScheduleRotationAvgOrderByAggregateInput } from './csp-schedule-rotation-avg-order-by-aggregate.input';
import { CspScheduleRotationMaxOrderByAggregateInput } from './csp-schedule-rotation-max-order-by-aggregate.input';
import { CspScheduleRotationMinOrderByAggregateInput } from './csp-schedule-rotation-min-order-by-aggregate.input';
import { CspScheduleRotationSumOrderByAggregateInput } from './csp-schedule-rotation-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleRotationOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    teamId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    anchorDate?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    pattern?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveFrom?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    effectiveTo?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;

    @Field(() => CspScheduleRotationCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleRotationCountOrderByAggregateInput;

    @Field(() => CspScheduleRotationAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleRotationAvgOrderByAggregateInput;

    @Field(() => CspScheduleRotationMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleRotationMaxOrderByAggregateInput;

    @Field(() => CspScheduleRotationMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleRotationMinOrderByAggregateInput;

    @Field(() => CspScheduleRotationSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleRotationSumOrderByAggregateInput;
}
