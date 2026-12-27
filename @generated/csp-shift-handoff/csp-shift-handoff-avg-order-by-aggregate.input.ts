import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspShiftHandoffAvgOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    acknowledgedByUserId?: keyof typeof SortOrder;
}
