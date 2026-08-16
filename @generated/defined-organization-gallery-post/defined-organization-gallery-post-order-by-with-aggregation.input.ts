import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationGalleryPostCountOrderByAggregateInput } from './defined-organization-gallery-post-count-order-by-aggregate.input';
import { DefinedOrganizationGalleryPostAvgOrderByAggregateInput } from './defined-organization-gallery-post-avg-order-by-aggregate.input';
import { DefinedOrganizationGalleryPostMaxOrderByAggregateInput } from './defined-organization-gallery-post-max-order-by-aggregate.input';
import { DefinedOrganizationGalleryPostMinOrderByAggregateInput } from './defined-organization-gallery-post-min-order-by-aggregate.input';
import { DefinedOrganizationGalleryPostSumOrderByAggregateInput } from './defined-organization-gallery-post-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationGalleryPostOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    title?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    caption?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    eventDate?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    venue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    city?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    stateCode?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    stateName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    locationLabel?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    publishedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    coverMediaId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    createdByUserId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationGalleryPostCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryPostCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationGalleryPostAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryPostMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryPostMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationGalleryPostSumOrderByAggregateInput;
}
