import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleMonthCountOrderByAggregateInput } from './csp-schedule-month-count-order-by-aggregate.input';
import { CspScheduleMonthAvgOrderByAggregateInput } from './csp-schedule-month-avg-order-by-aggregate.input';
import { CspScheduleMonthMaxOrderByAggregateInput } from './csp-schedule-month-max-order-by-aggregate.input';
import { CspScheduleMonthMinOrderByAggregateInput } from './csp-schedule-month-min-order-by-aggregate.input';
import { CspScheduleMonthSumOrderByAggregateInput } from './csp-schedule-month-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleMonthOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    year?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    month?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    publishedRevisionId?: SortOrderInput;

    @Field(() => CspScheduleMonthCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleMonthCountOrderByAggregateInput;

    @Field(() => CspScheduleMonthAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleMonthAvgOrderByAggregateInput;

    @Field(() => CspScheduleMonthMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleMonthMaxOrderByAggregateInput;

    @Field(() => CspScheduleMonthMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleMonthMinOrderByAggregateInput;

    @Field(() => CspScheduleMonthSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleMonthSumOrderByAggregateInput;
}
