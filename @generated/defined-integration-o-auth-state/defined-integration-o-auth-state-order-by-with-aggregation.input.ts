import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedIntegrationOAuthStateCountOrderByAggregateInput } from './defined-integration-o-auth-state-count-order-by-aggregate.input';
import { DefinedIntegrationOAuthStateAvgOrderByAggregateInput } from './defined-integration-o-auth-state-avg-order-by-aggregate.input';
import { DefinedIntegrationOAuthStateMaxOrderByAggregateInput } from './defined-integration-o-auth-state-max-order-by-aggregate.input';
import { DefinedIntegrationOAuthStateMinOrderByAggregateInput } from './defined-integration-o-auth-state-min-order-by-aggregate.input';
import { DefinedIntegrationOAuthStateSumOrderByAggregateInput } from './defined-integration-o-auth-state-sum-order-by-aggregate.input';

@InputType()
export class DefinedIntegrationOAuthStateOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    token?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    expiresAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    consumedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => DefinedIntegrationOAuthStateCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedIntegrationOAuthStateCountOrderByAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedIntegrationOAuthStateAvgOrderByAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedIntegrationOAuthStateMaxOrderByAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedIntegrationOAuthStateMinOrderByAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedIntegrationOAuthStateSumOrderByAggregateInput;
}
