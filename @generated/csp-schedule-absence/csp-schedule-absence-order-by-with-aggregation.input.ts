import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleAbsenceCountOrderByAggregateInput } from './csp-schedule-absence-count-order-by-aggregate.input';
import { CspScheduleAbsenceMaxOrderByAggregateInput } from './csp-schedule-absence-max-order-by-aggregate.input';
import { CspScheduleAbsenceMinOrderByAggregateInput } from './csp-schedule-absence-min-order-by-aggregate.input';

@InputType()
export class CspScheduleAbsenceOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    revisionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    absenceType?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspScheduleAbsenceCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleAbsenceCountOrderByAggregateInput;

    @Field(() => CspScheduleAbsenceMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleAbsenceMaxOrderByAggregateInput;

    @Field(() => CspScheduleAbsenceMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleAbsenceMinOrderByAggregateInput;
}
