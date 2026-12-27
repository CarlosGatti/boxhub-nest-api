import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspInmateTemporaryStatusCountOrderByAggregateInput } from './csp-inmate-temporary-status-count-order-by-aggregate.input';
import { CspInmateTemporaryStatusMaxOrderByAggregateInput } from './csp-inmate-temporary-status-max-order-by-aggregate.input';
import { CspInmateTemporaryStatusMinOrderByAggregateInput } from './csp-inmate-temporary-status-min-order-by-aggregate.input';

@InputType()
export class CspInmateTemporaryStatusOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    statusKind?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    endedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspInmateTemporaryStatusCountOrderByAggregateInput, {nullable:true})
    _count?: CspInmateTemporaryStatusCountOrderByAggregateInput;

    @Field(() => CspInmateTemporaryStatusMaxOrderByAggregateInput, {nullable:true})
    _max?: CspInmateTemporaryStatusMaxOrderByAggregateInput;

    @Field(() => CspInmateTemporaryStatusMinOrderByAggregateInput, {nullable:true})
    _min?: CspInmateTemporaryStatusMinOrderByAggregateInput;
}
