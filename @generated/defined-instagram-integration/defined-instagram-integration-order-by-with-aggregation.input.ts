import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedInstagramIntegrationCountOrderByAggregateInput } from './defined-instagram-integration-count-order-by-aggregate.input';
import { DefinedInstagramIntegrationAvgOrderByAggregateInput } from './defined-instagram-integration-avg-order-by-aggregate.input';
import { DefinedInstagramIntegrationMaxOrderByAggregateInput } from './defined-instagram-integration-max-order-by-aggregate.input';
import { DefinedInstagramIntegrationMinOrderByAggregateInput } from './defined-instagram-integration-min-order-by-aggregate.input';
import { DefinedInstagramIntegrationSumOrderByAggregateInput } from './defined-instagram-integration-sum-order-by-aggregate.input';

@InputType()
export class DefinedInstagramIntegrationOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    instagramUserId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    username?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    profileUrl?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    accessTokenEncrypted?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    tokenExpiresAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    enabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageEnabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageLimit?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    lastSyncAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    connectedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    connectedByUserId?: SortOrderInput;

    @Field(() => DefinedInstagramIntegrationCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedInstagramIntegrationCountOrderByAggregateInput;

    @Field(() => DefinedInstagramIntegrationAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedInstagramIntegrationAvgOrderByAggregateInput;

    @Field(() => DefinedInstagramIntegrationMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedInstagramIntegrationMaxOrderByAggregateInput;

    @Field(() => DefinedInstagramIntegrationMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedInstagramIntegrationMinOrderByAggregateInput;

    @Field(() => DefinedInstagramIntegrationSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedInstagramIntegrationSumOrderByAggregateInput;
}
