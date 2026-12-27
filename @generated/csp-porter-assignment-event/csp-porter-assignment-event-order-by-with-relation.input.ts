import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspPorterAssignmentOrderByWithRelationInput } from '../csp-porter-assignment/csp-porter-assignment-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentEventOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    eventType?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    previousStatus?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    newStatus?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    actorUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    occurredAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    reason?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    administrativeNote?: SortOrderInput;

    @Field(() => CspPorterAssignmentOrderByWithRelationInput, {nullable:true})
    assignment?: CspPorterAssignmentOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    actor?: UserOrderByWithRelationInput;
}
