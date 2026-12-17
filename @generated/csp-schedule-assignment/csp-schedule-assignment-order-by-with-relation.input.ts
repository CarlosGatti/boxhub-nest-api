import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleRevisionOrderByWithRelationInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-with-relation.input';
import { CspScheduleEmployeeOrderByWithRelationInput } from '../csp-schedule-employee/csp-schedule-employee-order-by-with-relation.input';
import { CspSchedulePostOrderByWithRelationInput } from '../csp-schedule-post/csp-schedule-post-order-by-with-relation.input';
import { CspScheduleShiftTemplateOrderByWithRelationInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-order-by-with-relation.input';
import { CspScheduleAbsenceOrderByRelationAggregateInput } from '../csp-schedule-absence/csp-schedule-absence-order-by-relation-aggregate.input';
import { CspScheduleReplacementOrderByRelationAggregateInput } from '../csp-schedule-replacement/csp-schedule-replacement-order-by-relation-aggregate.input';

@InputType()
export class CspScheduleAssignmentOrderByWithRelationInput {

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

    @Field(() => CspScheduleRevisionOrderByWithRelationInput, {nullable:true})
    revision?: CspScheduleRevisionOrderByWithRelationInput;

    @Field(() => CspScheduleEmployeeOrderByWithRelationInput, {nullable:true})
    employee?: CspScheduleEmployeeOrderByWithRelationInput;

    @Field(() => CspSchedulePostOrderByWithRelationInput, {nullable:true})
    post?: CspSchedulePostOrderByWithRelationInput;

    @Field(() => CspScheduleShiftTemplateOrderByWithRelationInput, {nullable:true})
    shiftTemplate?: CspScheduleShiftTemplateOrderByWithRelationInput;

    @Field(() => CspScheduleAbsenceOrderByRelationAggregateInput, {nullable:true})
    absences?: CspScheduleAbsenceOrderByRelationAggregateInput;

    @Field(() => CspScheduleReplacementOrderByRelationAggregateInput, {nullable:true})
    replacementsAsOriginal?: CspScheduleReplacementOrderByRelationAggregateInput;
}
