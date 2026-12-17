import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleIdempotencyCountOrderByAggregateInput } from './csp-schedule-idempotency-count-order-by-aggregate.input';
import { CspScheduleIdempotencyMaxOrderByAggregateInput } from './csp-schedule-idempotency-max-order-by-aggregate.input';
import { CspScheduleIdempotencyMinOrderByAggregateInput } from './csp-schedule-idempotency-min-order-by-aggregate.input';

@InputType()
export class CspScheduleIdempotencyOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    key?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    revisionId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    operation?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    result?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleIdempotencyCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleIdempotencyCountOrderByAggregateInput;

    @Field(() => CspScheduleIdempotencyMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleIdempotencyMaxOrderByAggregateInput;

    @Field(() => CspScheduleIdempotencyMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleIdempotencyMinOrderByAggregateInput;
}
