import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleUnitMemberCountOrderByAggregateInput } from './csp-schedule-unit-member-count-order-by-aggregate.input';
import { CspScheduleUnitMemberAvgOrderByAggregateInput } from './csp-schedule-unit-member-avg-order-by-aggregate.input';
import { CspScheduleUnitMemberMaxOrderByAggregateInput } from './csp-schedule-unit-member-max-order-by-aggregate.input';
import { CspScheduleUnitMemberMinOrderByAggregateInput } from './csp-schedule-unit-member-min-order-by-aggregate.input';
import { CspScheduleUnitMemberSumOrderByAggregateInput } from './csp-schedule-unit-member-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleUnitMemberOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    role?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    employeeId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitMemberCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleUnitMemberCountOrderByAggregateInput;

    @Field(() => CspScheduleUnitMemberAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleUnitMemberAvgOrderByAggregateInput;

    @Field(() => CspScheduleUnitMemberMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleUnitMemberMaxOrderByAggregateInput;

    @Field(() => CspScheduleUnitMemberMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleUnitMemberMinOrderByAggregateInput;

    @Field(() => CspScheduleUnitMemberSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleUnitMemberSumOrderByAggregateInput;
}
