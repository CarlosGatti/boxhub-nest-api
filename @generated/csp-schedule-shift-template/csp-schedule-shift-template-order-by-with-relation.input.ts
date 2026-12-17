import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';
import { CspCoverageRuleOrderByRelationAggregateInput } from '../csp-coverage-rule/csp-coverage-rule-order-by-relation-aggregate.input';
import { CspScheduleAssignmentOrderByRelationAggregateInput } from '../csp-schedule-assignment/csp-schedule-assignment-order-by-relation-aggregate.input';

@InputType()
export class CspScheduleShiftTemplateOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    startTimeLocal?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endTimeLocal?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    crossesMidnight?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;

    @Field(() => CspCoverageRuleOrderByRelationAggregateInput, {nullable:true})
    coverageRules?: CspCoverageRuleOrderByRelationAggregateInput;

    @Field(() => CspScheduleAssignmentOrderByRelationAggregateInput, {nullable:true})
    assignments?: CspScheduleAssignmentOrderByRelationAggregateInput;
}
