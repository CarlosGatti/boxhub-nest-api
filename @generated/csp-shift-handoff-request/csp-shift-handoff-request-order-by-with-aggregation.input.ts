import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspShiftHandoffRequestCountOrderByAggregateInput } from './csp-shift-handoff-request-count-order-by-aggregate.input';
import { CspShiftHandoffRequestMaxOrderByAggregateInput } from './csp-shift-handoff-request-max-order-by-aggregate.input';
import { CspShiftHandoffRequestMinOrderByAggregateInput } from './csp-shift-handoff-request-min-order-by-aggregate.input';

@InputType()
export class CspShiftHandoffRequestOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    handoffId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestId?: keyof typeof SortOrder;

    @Field(() => CspShiftHandoffRequestCountOrderByAggregateInput, {nullable:true})
    _count?: CspShiftHandoffRequestCountOrderByAggregateInput;

    @Field(() => CspShiftHandoffRequestMaxOrderByAggregateInput, {nullable:true})
    _max?: CspShiftHandoffRequestMaxOrderByAggregateInput;

    @Field(() => CspShiftHandoffRequestMinOrderByAggregateInput, {nullable:true})
    _min?: CspShiftHandoffRequestMinOrderByAggregateInput;
}
