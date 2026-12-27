import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspShiftHandoffCountOrderByAggregateInput } from './csp-shift-handoff-count-order-by-aggregate.input';
import { CspShiftHandoffAvgOrderByAggregateInput } from './csp-shift-handoff-avg-order-by-aggregate.input';
import { CspShiftHandoffMaxOrderByAggregateInput } from './csp-shift-handoff-max-order-by-aggregate.input';
import { CspShiftHandoffMinOrderByAggregateInput } from './csp-shift-handoff-min-order-by-aggregate.input';
import { CspShiftHandoffSumOrderByAggregateInput } from './csp-shift-handoff-sum-order-by-aggregate.input';

@InputType()
export class CspShiftHandoffOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fromShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    toShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    handoffAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    acknowledgedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    acknowledgedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspShiftHandoffCountOrderByAggregateInput, {nullable:true})
    _count?: CspShiftHandoffCountOrderByAggregateInput;

    @Field(() => CspShiftHandoffAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspShiftHandoffAvgOrderByAggregateInput;

    @Field(() => CspShiftHandoffMaxOrderByAggregateInput, {nullable:true})
    _max?: CspShiftHandoffMaxOrderByAggregateInput;

    @Field(() => CspShiftHandoffMinOrderByAggregateInput, {nullable:true})
    _min?: CspShiftHandoffMinOrderByAggregateInput;

    @Field(() => CspShiftHandoffSumOrderByAggregateInput, {nullable:true})
    _sum?: CspShiftHandoffSumOrderByAggregateInput;
}
