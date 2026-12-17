import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleEmployeeCountOrderByAggregateInput } from './csp-schedule-employee-count-order-by-aggregate.input';
import { CspScheduleEmployeeMaxOrderByAggregateInput } from './csp-schedule-employee-max-order-by-aggregate.input';
import { CspScheduleEmployeeMinOrderByAggregateInput } from './csp-schedule-employee-min-order-by-aggregate.input';

@InputType()
export class CspScheduleEmployeeOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    employeeNumber?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    badgeId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    positionCode?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    displayName?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    teamId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspScheduleEmployeeCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleEmployeeCountOrderByAggregateInput;

    @Field(() => CspScheduleEmployeeMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleEmployeeMaxOrderByAggregateInput;

    @Field(() => CspScheduleEmployeeMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleEmployeeMinOrderByAggregateInput;
}
