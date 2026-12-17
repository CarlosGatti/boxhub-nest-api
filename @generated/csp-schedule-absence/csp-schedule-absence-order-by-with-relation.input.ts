import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleRevisionOrderByWithRelationInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-with-relation.input';
import { CspScheduleAssignmentOrderByWithRelationInput } from '../csp-schedule-assignment/csp-schedule-assignment-order-by-with-relation.input';
import { CspScheduleReplacementOrderByRelationAggregateInput } from '../csp-schedule-replacement/csp-schedule-replacement-order-by-relation-aggregate.input';

@InputType()
export class CspScheduleAbsenceOrderByWithRelationInput {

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

    @Field(() => CspScheduleRevisionOrderByWithRelationInput, {nullable:true})
    revision?: CspScheduleRevisionOrderByWithRelationInput;

    @Field(() => CspScheduleAssignmentOrderByWithRelationInput, {nullable:true})
    assignment?: CspScheduleAssignmentOrderByWithRelationInput;

    @Field(() => CspScheduleReplacementOrderByRelationAggregateInput, {nullable:true})
    replacements?: CspScheduleReplacementOrderByRelationAggregateInput;
}
