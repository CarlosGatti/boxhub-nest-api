import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspPorterPositionCountOrderByAggregateInput } from './csp-porter-position-count-order-by-aggregate.input';
import { CspPorterPositionAvgOrderByAggregateInput } from './csp-porter-position-avg-order-by-aggregate.input';
import { CspPorterPositionMaxOrderByAggregateInput } from './csp-porter-position-max-order-by-aggregate.input';
import { CspPorterPositionMinOrderByAggregateInput } from './csp-porter-position-min-order-by-aggregate.input';
import { CspPorterPositionSumOrderByAggregateInput } from './csp-porter-position-sum-order-by-aggregate.input';

@InputType()
export class CspPorterPositionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    administrativeAreaId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    maxActiveAssignments?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspPorterPositionCountOrderByAggregateInput, {nullable:true})
    _count?: CspPorterPositionCountOrderByAggregateInput;

    @Field(() => CspPorterPositionAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspPorterPositionAvgOrderByAggregateInput;

    @Field(() => CspPorterPositionMaxOrderByAggregateInput, {nullable:true})
    _max?: CspPorterPositionMaxOrderByAggregateInput;

    @Field(() => CspPorterPositionMinOrderByAggregateInput, {nullable:true})
    _min?: CspPorterPositionMinOrderByAggregateInput;

    @Field(() => CspPorterPositionSumOrderByAggregateInput, {nullable:true})
    _sum?: CspPorterPositionSumOrderByAggregateInput;
}
