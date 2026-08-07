import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationInstagramItemCountOrderByAggregateInput } from './defined-organization-instagram-item-count-order-by-aggregate.input';
import { DefinedOrganizationInstagramItemAvgOrderByAggregateInput } from './defined-organization-instagram-item-avg-order-by-aggregate.input';
import { DefinedOrganizationInstagramItemMaxOrderByAggregateInput } from './defined-organization-instagram-item-max-order-by-aggregate.input';
import { DefinedOrganizationInstagramItemMinOrderByAggregateInput } from './defined-organization-instagram-item-min-order-by-aggregate.input';
import { DefinedOrganizationInstagramItemSumOrderByAggregateInput } from './defined-organization-instagram-item-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationInstagramItemOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    feedId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    mediaType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    mediaUrl?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    thumbnailUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    permalink?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    caption?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    publishedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationInstagramItemCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationInstagramItemCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationInstagramItemAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationInstagramItemMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationInstagramItemMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationInstagramItemSumOrderByAggregateInput;
}
