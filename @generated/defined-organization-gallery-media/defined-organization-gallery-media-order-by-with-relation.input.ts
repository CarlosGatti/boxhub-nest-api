import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationOrderByWithRelationInput } from '../defined-organization/defined-organization-order-by-with-relation.input';
import { DefinedOrganizationGalleryPostOrderByWithRelationInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-order-by-with-relation.input';

@InputType()
export class DefinedOrganizationGalleryMediaOrderByWithRelationInput {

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

    @Field(() => DefinedOrganizationOrderByWithRelationInput, {nullable:true})
    organization?: DefinedOrganizationOrderByWithRelationInput;

    @Field(() => DefinedOrganizationGalleryPostOrderByWithRelationInput, {nullable:true})
    post?: DefinedOrganizationGalleryPostOrderByWithRelationInput;

    @Field(() => DefinedOrganizationGalleryPostOrderByWithRelationInput, {nullable:true})
    coverForPost?: DefinedOrganizationGalleryPostOrderByWithRelationInput;
}
