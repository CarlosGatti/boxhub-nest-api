import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspDeescalationRequestEventCountOrderByAggregateInput } from './csp-deescalation-request-event-count-order-by-aggregate.input';
import { CspDeescalationRequestEventAvgOrderByAggregateInput } from './csp-deescalation-request-event-avg-order-by-aggregate.input';
import { CspDeescalationRequestEventMaxOrderByAggregateInput } from './csp-deescalation-request-event-max-order-by-aggregate.input';
import { CspDeescalationRequestEventMinOrderByAggregateInput } from './csp-deescalation-request-event-min-order-by-aggregate.input';
import { CspDeescalationRequestEventSumOrderByAggregateInput } from './csp-deescalation-request-event-sum-order-by-aggregate.input';

@InputType()
export class CspDeescalationRequestEventOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    fromStatus?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    toStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    actorUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    occurredAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspDeescalationRequestEventCountOrderByAggregateInput, {nullable:true})
    _count?: CspDeescalationRequestEventCountOrderByAggregateInput;

    @Field(() => CspDeescalationRequestEventAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspDeescalationRequestEventAvgOrderByAggregateInput;

    @Field(() => CspDeescalationRequestEventMaxOrderByAggregateInput, {nullable:true})
    _max?: CspDeescalationRequestEventMaxOrderByAggregateInput;

    @Field(() => CspDeescalationRequestEventMinOrderByAggregateInput, {nullable:true})
    _min?: CspDeescalationRequestEventMinOrderByAggregateInput;

    @Field(() => CspDeescalationRequestEventSumOrderByAggregateInput, {nullable:true})
    _sum?: CspDeescalationRequestEventSumOrderByAggregateInput;
}
