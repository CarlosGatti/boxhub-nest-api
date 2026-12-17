import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspSchedulePostCountOrderByAggregateInput } from './csp-schedule-post-count-order-by-aggregate.input';
import { CspSchedulePostMaxOrderByAggregateInput } from './csp-schedule-post-max-order-by-aggregate.input';
import { CspSchedulePostMinOrderByAggregateInput } from './csp-schedule-post-min-order-by-aggregate.input';

@InputType()
export class CspSchedulePostOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => CspSchedulePostCountOrderByAggregateInput, {nullable:true})
    _count?: CspSchedulePostCountOrderByAggregateInput;

    @Field(() => CspSchedulePostMaxOrderByAggregateInput, {nullable:true})
    _max?: CspSchedulePostMaxOrderByAggregateInput;

    @Field(() => CspSchedulePostMinOrderByAggregateInput, {nullable:true})
    _min?: CspSchedulePostMinOrderByAggregateInput;
}
