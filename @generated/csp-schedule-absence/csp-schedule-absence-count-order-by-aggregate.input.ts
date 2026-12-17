import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspScheduleAbsenceCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    revisionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    absenceType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    note?: keyof typeof SortOrder;
}
