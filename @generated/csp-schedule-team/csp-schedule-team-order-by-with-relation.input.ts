import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';
import { CspScheduleEmployeeOrderByRelationAggregateInput } from '../csp-schedule-employee/csp-schedule-employee-order-by-relation-aggregate.input';

@InputType()
export class CspScheduleTeamOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;

    @Field(() => CspScheduleEmployeeOrderByRelationAggregateInput, {nullable:true})
    employees?: CspScheduleEmployeeOrderByRelationAggregateInput;
}
