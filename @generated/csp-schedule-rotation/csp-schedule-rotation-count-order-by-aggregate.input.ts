import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspScheduleRotationCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    teamId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    anchorDate?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    pattern?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveFrom?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveTo?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;
}
