import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleCodeCountOrderByAggregateInput } from './csp-schedule-code-count-order-by-aggregate.input';
import { CspScheduleCodeMaxOrderByAggregateInput } from './csp-schedule-code-max-order-by-aggregate.input';
import { CspScheduleCodeMinOrderByAggregateInput } from './csp-schedule-code-min-order-by-aggregate.input';

@InputType()
export class CspScheduleCodeOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    countsAsWork?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    needsReview?: keyof typeof SortOrder;

    @Field(() => CspScheduleCodeCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleCodeCountOrderByAggregateInput;

    @Field(() => CspScheduleCodeMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleCodeMaxOrderByAggregateInput;

    @Field(() => CspScheduleCodeMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleCodeMinOrderByAggregateInput;
}
