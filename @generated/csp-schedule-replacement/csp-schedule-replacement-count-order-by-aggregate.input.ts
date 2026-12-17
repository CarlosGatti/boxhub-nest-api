import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspScheduleReplacementCountOrderByAggregateInput {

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

    @Field(() => SortOrder, {nullable:true})
    coverAssignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    note?: keyof typeof SortOrder;
}
