import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspPorterAssignmentEventCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    eventType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    previousStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    newStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    actorUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    occurredAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reason?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    administrativeNote?: keyof typeof SortOrder;
}
