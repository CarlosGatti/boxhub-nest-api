import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleRevisionOrderByWithRelationInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-with-relation.input';
import { CspScheduleAbsenceOrderByWithRelationInput } from '../csp-schedule-absence/csp-schedule-absence-order-by-with-relation.input';
import { CspScheduleAssignmentOrderByWithRelationInput } from '../csp-schedule-assignment/csp-schedule-assignment-order-by-with-relation.input';
import { CspScheduleEmployeeOrderByWithRelationInput } from '../csp-schedule-employee/csp-schedule-employee-order-by-with-relation.input';

@InputType()
export class CspScheduleReplacementOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    revisionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    absenceId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    originalAssignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    coverEmployeeId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    coverAssignmentId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspScheduleRevisionOrderByWithRelationInput, {nullable:true})
    revision?: CspScheduleRevisionOrderByWithRelationInput;

    @Field(() => CspScheduleAbsenceOrderByWithRelationInput, {nullable:true})
    absence?: CspScheduleAbsenceOrderByWithRelationInput;

    @Field(() => CspScheduleAssignmentOrderByWithRelationInput, {nullable:true})
    originalAssignment?: CspScheduleAssignmentOrderByWithRelationInput;

    @Field(() => CspScheduleEmployeeOrderByWithRelationInput, {nullable:true})
    coverEmployee?: CspScheduleEmployeeOrderByWithRelationInput;
}
