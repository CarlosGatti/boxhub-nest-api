import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { DefinedOrganizationGalleryPostOrderByWithRelationInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-order-by-with-relation.input';
import { DefinedOrganizationGalleryTagOrderByWithRelationInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-order-by-with-relation.input';

@InputType()
export class DefinedOrganizationGalleryPostTagOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    galleryPostId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    galleryTagId?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationGalleryPostOrderByWithRelationInput, {nullable:true})
    post?: DefinedOrganizationGalleryPostOrderByWithRelationInput;

    @Field(() => DefinedOrganizationGalleryTagOrderByWithRelationInput, {nullable:true})
    tag?: DefinedOrganizationGalleryTagOrderByWithRelationInput;
}
