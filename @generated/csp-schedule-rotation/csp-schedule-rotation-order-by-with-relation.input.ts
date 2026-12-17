import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';

@InputType()
export class CspScheduleRotationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    teamId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    anchorDate?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    pattern?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveFrom?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    effectiveTo?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;
}
