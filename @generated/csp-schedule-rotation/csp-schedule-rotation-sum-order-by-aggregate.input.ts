import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspScheduleRotationSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;
}
