import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleAssignmentCountOrderByAggregateInput } from './csp-schedule-assignment-count-order-by-aggregate.input';
import { CspScheduleAssignmentMaxOrderByAggregateInput } from './csp-schedule-assignment-max-order-by-aggregate.input';
import { CspScheduleAssignmentMinOrderByAggregateInput } from './csp-schedule-assignment-min-order-by-aggregate.input';

@InputType()
export class CspScheduleAssignmentOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    revisionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    employeeId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    operationalDate?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    startsAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endsAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    postId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    shiftTemplateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignmentType?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    scheduleCode?: SortOrderInput;

    @Field(() => CspScheduleAssignmentCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleAssignmentCountOrderByAggregateInput;

    @Field(() => CspScheduleAssignmentMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleAssignmentMaxOrderByAggregateInput;

    @Field(() => CspScheduleAssignmentMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleAssignmentMinOrderByAggregateInput;
}
