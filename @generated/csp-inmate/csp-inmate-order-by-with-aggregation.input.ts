import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspInmateCountOrderByAggregateInput } from './csp-inmate-count-order-by-aggregate.input';
import { CspInmateMaxOrderByAggregateInput } from './csp-inmate-max-order-by-aggregate.input';
import { CspInmateMinOrderByAggregateInput } from './csp-inmate-min-order-by-aggregate.input';

@InputType()
export class CspInmateOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    institutionalId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    firstName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lastName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    recordStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    archivedAt?: SortOrderInput;

    @Field(() => CspInmateCountOrderByAggregateInput, {nullable:true})
    _count?: CspInmateCountOrderByAggregateInput;

    @Field(() => CspInmateMaxOrderByAggregateInput, {nullable:true})
    _max?: CspInmateMaxOrderByAggregateInput;

    @Field(() => CspInmateMinOrderByAggregateInput, {nullable:true})
    _min?: CspInmateMinOrderByAggregateInput;
}
