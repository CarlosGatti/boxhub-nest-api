import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspScheduleShiftTemplateAvgOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;
}
