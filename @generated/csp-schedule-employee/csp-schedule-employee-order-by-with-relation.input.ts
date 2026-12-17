import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';
import { CspScheduleTeamOrderByWithRelationInput } from '../csp-schedule-team/csp-schedule-team-order-by-with-relation.input';
import { CspScheduleUnitMemberOrderByWithRelationInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-order-by-with-relation.input';
import { CspScheduleAssignmentOrderByRelationAggregateInput } from '../csp-schedule-assignment/csp-schedule-assignment-order-by-relation-aggregate.input';
import { CspScheduleReplacementOrderByRelationAggregateInput } from '../csp-schedule-replacement/csp-schedule-replacement-order-by-relation-aggregate.input';

@InputType()
export class CspScheduleEmployeeOrderByWithRelationInput {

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

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;

    @Field(() => CspScheduleTeamOrderByWithRelationInput, {nullable:true})
    team?: CspScheduleTeamOrderByWithRelationInput;

    @Field(() => CspScheduleUnitMemberOrderByWithRelationInput, {nullable:true})
    member?: CspScheduleUnitMemberOrderByWithRelationInput;

    @Field(() => CspScheduleAssignmentOrderByRelationAggregateInput, {nullable:true})
    assignments?: CspScheduleAssignmentOrderByRelationAggregateInput;

    @Field(() => CspScheduleReplacementOrderByRelationAggregateInput, {nullable:true})
    replacementsAsCover?: CspScheduleReplacementOrderByRelationAggregateInput;
}
