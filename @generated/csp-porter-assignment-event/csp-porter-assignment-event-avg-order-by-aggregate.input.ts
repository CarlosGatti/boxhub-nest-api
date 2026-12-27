import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspPorterAssignmentEventAvgOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    actorUserId?: keyof typeof SortOrder;
}
