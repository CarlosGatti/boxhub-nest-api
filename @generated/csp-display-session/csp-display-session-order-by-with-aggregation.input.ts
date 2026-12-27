import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspDisplaySessionCountOrderByAggregateInput } from './csp-display-session-count-order-by-aggregate.input';
import { CspDisplaySessionMaxOrderByAggregateInput } from './csp-display-session-max-order-by-aggregate.input';
import { CspDisplaySessionMinOrderByAggregateInput } from './csp-display-session-min-order-by-aggregate.input';

@InputType()
export class CspDisplaySessionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tokenHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    expiresAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    revokedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    lastSyncAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspDisplaySessionCountOrderByAggregateInput, {nullable:true})
    _count?: CspDisplaySessionCountOrderByAggregateInput;

    @Field(() => CspDisplaySessionMaxOrderByAggregateInput, {nullable:true})
    _max?: CspDisplaySessionMaxOrderByAggregateInput;

    @Field(() => CspDisplaySessionMinOrderByAggregateInput, {nullable:true})
    _min?: CspDisplaySessionMinOrderByAggregateInput;
}
