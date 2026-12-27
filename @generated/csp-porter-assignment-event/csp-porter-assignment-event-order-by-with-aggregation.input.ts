import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspPorterAssignmentEventCountOrderByAggregateInput } from './csp-porter-assignment-event-count-order-by-aggregate.input';
import { CspPorterAssignmentEventAvgOrderByAggregateInput } from './csp-porter-assignment-event-avg-order-by-aggregate.input';
import { CspPorterAssignmentEventMaxOrderByAggregateInput } from './csp-porter-assignment-event-max-order-by-aggregate.input';
import { CspPorterAssignmentEventMinOrderByAggregateInput } from './csp-porter-assignment-event-min-order-by-aggregate.input';
import { CspPorterAssignmentEventSumOrderByAggregateInput } from './csp-porter-assignment-event-sum-order-by-aggregate.input';

@InputType()
export class CspPorterAssignmentEventOrderByWithAggregationInput {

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

    @Field(() => CspPorterAssignmentEventCountOrderByAggregateInput, {nullable:true})
    _count?: CspPorterAssignmentEventCountOrderByAggregateInput;

    @Field(() => CspPorterAssignmentEventAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspPorterAssignmentEventAvgOrderByAggregateInput;

    @Field(() => CspPorterAssignmentEventMaxOrderByAggregateInput, {nullable:true})
    _max?: CspPorterAssignmentEventMaxOrderByAggregateInput;

    @Field(() => CspPorterAssignmentEventMinOrderByAggregateInput, {nullable:true})
    _min?: CspPorterAssignmentEventMinOrderByAggregateInput;

    @Field(() => CspPorterAssignmentEventSumOrderByAggregateInput, {nullable:true})
    _sum?: CspPorterAssignmentEventSumOrderByAggregateInput;
}
