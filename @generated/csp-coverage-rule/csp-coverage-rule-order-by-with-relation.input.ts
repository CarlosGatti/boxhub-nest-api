import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';
import { CspSchedulePostOrderByWithRelationInput } from '../csp-schedule-post/csp-schedule-post-order-by-with-relation.input';
import { CspScheduleShiftTemplateOrderByWithRelationInput } from '../csp-schedule-shift-template/csp-schedule-shift-template-order-by-with-relation.input';

@InputType()
export class CspCoverageRuleOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    postId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    shiftTemplateId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    weekday?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    requiredCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveFrom?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    effectiveTo?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    needsReview?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;

    @Field(() => CspSchedulePostOrderByWithRelationInput, {nullable:true})
    post?: CspSchedulePostOrderByWithRelationInput;

    @Field(() => CspScheduleShiftTemplateOrderByWithRelationInput, {nullable:true})
    shiftTemplate?: CspScheduleShiftTemplateOrderByWithRelationInput;
}
