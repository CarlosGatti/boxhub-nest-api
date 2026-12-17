import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleShiftTemplateCountOrderByAggregateInput } from './csp-schedule-shift-template-count-order-by-aggregate.input';
import { CspScheduleShiftTemplateAvgOrderByAggregateInput } from './csp-schedule-shift-template-avg-order-by-aggregate.input';
import { CspScheduleShiftTemplateMaxOrderByAggregateInput } from './csp-schedule-shift-template-max-order-by-aggregate.input';
import { CspScheduleShiftTemplateMinOrderByAggregateInput } from './csp-schedule-shift-template-min-order-by-aggregate.input';
import { CspScheduleShiftTemplateSumOrderByAggregateInput } from './csp-schedule-shift-template-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleShiftTemplateOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    startTimeLocal?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endTimeLocal?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    crossesMidnight?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => CspScheduleShiftTemplateCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleShiftTemplateCountOrderByAggregateInput;

    @Field(() => CspScheduleShiftTemplateAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleShiftTemplateAvgOrderByAggregateInput;

    @Field(() => CspScheduleShiftTemplateMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleShiftTemplateMaxOrderByAggregateInput;

    @Field(() => CspScheduleShiftTemplateMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleShiftTemplateMinOrderByAggregateInput;

    @Field(() => CspScheduleShiftTemplateSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleShiftTemplateSumOrderByAggregateInput;
}
