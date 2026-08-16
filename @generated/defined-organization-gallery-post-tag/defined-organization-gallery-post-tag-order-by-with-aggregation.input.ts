import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { DefinedOrganizationGalleryPostTagCountOrderByAggregateInput } from './defined-organization-gallery-post-tag-count-order-by-aggregate.input';
import { DefinedOrganizationGalleryPostTagMaxOrderByAggregateInput } from './defined-organization-gallery-post-tag-max-order-by-aggregate.input';
import { DefinedOrganizationGalleryPostTagMinOrderByAggregateInput } from './defined-organization-gallery-post-tag-min-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationGalleryPostTagOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    galleryPostId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    galleryTagId?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationGalleryPostTagCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryPostTagCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostTagMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryPostTagMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostTagMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryPostTagMinOrderByAggregateInput;
}
