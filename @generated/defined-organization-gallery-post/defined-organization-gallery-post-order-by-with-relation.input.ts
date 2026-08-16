import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationOrderByWithRelationInput } from '../defined-organization/defined-organization-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaOrderByWithRelationInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-order-by-with-relation.input';
import { DefinedOrganizationGalleryMediaOrderByRelationAggregateInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-order-by-relation-aggregate.input';
import { DefinedOrganizationGalleryPostTagOrderByRelationAggregateInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-order-by-relation-aggregate.input';

@InputType()
export class DefinedOrganizationGalleryPostOrderByWithRelationInput {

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

    @Field(() => DefinedOrganizationOrderByWithRelationInput, {nullable:true})
    organization?: DefinedOrganizationOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    createdBy?: UserOrderByWithRelationInput;

    @Field(() => DefinedOrganizationGalleryMediaOrderByWithRelationInput, {nullable:true})
    coverMedia?: DefinedOrganizationGalleryMediaOrderByWithRelationInput;

    @Field(() => DefinedOrganizationGalleryMediaOrderByRelationAggregateInput, {nullable:true})
    media?: DefinedOrganizationGalleryMediaOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostTagOrderByRelationAggregateInput, {nullable:true})
    tags?: DefinedOrganizationGalleryPostTagOrderByRelationAggregateInput;
}
