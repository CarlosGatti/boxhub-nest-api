import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleUnitMemberOrderByRelationAggregateInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-order-by-relation-aggregate.input';
import { CspScheduleEmployeeOrderByRelationAggregateInput } from '../csp-schedule-employee/csp-schedule-employee-order-by-relation-aggregate.input';
import { CspScheduleTeamOrderByRelationAggregateInput } from '../csp-schedule-team/csp-schedule-team-order-by-relation-aggregate.input';
import { CspSchedulePostOrderByRelationAggregateInput } from '../csp-schedule-post/csp-schedule-post-order-by-relation-aggregate.input';
import { CspScheduleShiftTemplateOrderByRelationAggregateInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-order-by-relation-aggregate.input';
import { CspScheduleCodeOrderByRelationAggregateInput } from '../csp-schedule-code/csp-schedule-code-order-by-relation-aggregate.input';
import { CspScheduleRotationOrderByRelationAggregateInput } from '../csp-schedule-rotation/csp-schedule-rotation-order-by-relation-aggregate.input';
import { CspCoverageRuleOrderByRelationAggregateInput } from '../csp-coverage-rule/csp-coverage-rule-order-by-relation-aggregate.input';
import { CspScheduleMonthOrderByRelationAggregateInput } from '../csp-schedule-month/csp-schedule-month-order-by-relation-aggregate.input';
import { CspScheduleImportBatchOrderByRelationAggregateInput } from '../csp-schedule-import-batch/csp-schedule-import-batch-order-by-relation-aggregate.input';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';

@InputType()
export class CspScheduleUnitOrderByWithRelationInput {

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

    @Field(() => CspScheduleUnitMemberOrderByRelationAggregateInput, {nullable:true})
    members?: CspScheduleUnitMemberOrderByRelationAggregateInput;

    @Field(() => CspScheduleEmployeeOrderByRelationAggregateInput, {nullable:true})
    employees?: CspScheduleEmployeeOrderByRelationAggregateInput;

    @Field(() => CspScheduleTeamOrderByRelationAggregateInput, {nullable:true})
    teams?: CspScheduleTeamOrderByRelationAggregateInput;

    @Field(() => CspSchedulePostOrderByRelationAggregateInput, {nullable:true})
    posts?: CspSchedulePostOrderByRelationAggregateInput;

    @Field(() => CspScheduleShiftTemplateOrderByRelationAggregateInput, {nullable:true})
    shiftTemplates?: CspScheduleShiftTemplateOrderByRelationAggregateInput;

    @Field(() => CspScheduleCodeOrderByRelationAggregateInput, {nullable:true})
    scheduleCodes?: CspScheduleCodeOrderByRelationAggregateInput;

    @Field(() => CspScheduleRotationOrderByRelationAggregateInput, {nullable:true})
    rotations?: CspScheduleRotationOrderByRelationAggregateInput;

    @Field(() => CspCoverageRuleOrderByRelationAggregateInput, {nullable:true})
    coverageRules?: CspCoverageRuleOrderByRelationAggregateInput;

    @Field(() => CspScheduleMonthOrderByRelationAggregateInput, {nullable:true})
    months?: CspScheduleMonthOrderByRelationAggregateInput;

    @Field(() => CspScheduleImportBatchOrderByRelationAggregateInput, {nullable:true})
    importBatches?: CspScheduleImportBatchOrderByRelationAggregateInput;

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    operationsFacility?: CspOperationsFacilityOrderByWithRelationInput;
}
