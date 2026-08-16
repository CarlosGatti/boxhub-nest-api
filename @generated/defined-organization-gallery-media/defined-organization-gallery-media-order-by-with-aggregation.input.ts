import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationGalleryMediaCountOrderByAggregateInput } from './defined-organization-gallery-media-count-order-by-aggregate.input';
import { DefinedOrganizationGalleryMediaAvgOrderByAggregateInput } from './defined-organization-gallery-media-avg-order-by-aggregate.input';
import { DefinedOrganizationGalleryMediaMaxOrderByAggregateInput } from './defined-organization-gallery-media-max-order-by-aggregate.input';
import { DefinedOrganizationGalleryMediaMinOrderByAggregateInput } from './defined-organization-gallery-media-min-order-by-aggregate.input';
import { DefinedOrganizationGalleryMediaSumOrderByAggregateInput } from './defined-organization-gallery-media-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationGalleryMediaOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    galleryPostId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    position?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    kind?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    alt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    width?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    height?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    bytes?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    mime?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    storageKey?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    url?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    thumbUrl?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationGalleryMediaCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryMediaCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationGalleryMediaAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryMediaMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryMediaMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationGalleryMediaSumOrderByAggregateInput;
}
