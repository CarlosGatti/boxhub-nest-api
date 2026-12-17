import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';

@InputType()
export class CspScheduleCodeOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    countsAsWork?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    needsReview?: keyof typeof SortOrder;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;
}
