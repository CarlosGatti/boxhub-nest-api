import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsFacilityCountOrderByAggregateInput } from './csp-operations-facility-count-order-by-aggregate.input';
import { CspOperationsFacilityMaxOrderByAggregateInput } from './csp-operations-facility-max-order-by-aggregate.input';
import { CspOperationsFacilityMinOrderByAggregateInput } from './csp-operations-facility-min-order-by-aggregate.input';

@InputType()
export class CspOperationsFacilityOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    timezone?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    scheduleUnitId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspOperationsFacilityCountOrderByAggregateInput, {nullable:true})
    _count?: CspOperationsFacilityCountOrderByAggregateInput;

    @Field(() => CspOperationsFacilityMaxOrderByAggregateInput, {nullable:true})
    _max?: CspOperationsFacilityMaxOrderByAggregateInput;

    @Field(() => CspOperationsFacilityMinOrderByAggregateInput, {nullable:true})
    _min?: CspOperationsFacilityMinOrderByAggregateInput;
}
