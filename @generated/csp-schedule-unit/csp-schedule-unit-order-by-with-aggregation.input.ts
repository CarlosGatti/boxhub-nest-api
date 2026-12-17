import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleUnitCountOrderByAggregateInput } from './csp-schedule-unit-count-order-by-aggregate.input';
import { CspScheduleUnitMaxOrderByAggregateInput } from './csp-schedule-unit-max-order-by-aggregate.input';
import { CspScheduleUnitMinOrderByAggregateInput } from './csp-schedule-unit-min-order-by-aggregate.input';

@InputType()
export class CspScheduleUnitOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    timezone?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    allowAdjacentShifts?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleUnitCountOrderByAggregateInput;

    @Field(() => CspScheduleUnitMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleUnitMaxOrderByAggregateInput;

    @Field(() => CspScheduleUnitMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleUnitMinOrderByAggregateInput;
}
