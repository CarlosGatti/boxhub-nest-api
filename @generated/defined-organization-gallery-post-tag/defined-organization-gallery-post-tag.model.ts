import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPost } from '../defined-organization-gallery-post/defined-organization-gallery-post.model';
import { DefinedOrganizationGalleryTag } from '../defined-organization-gallery-tag/defined-organization-gallery-tag.model';

@ObjectType()
export class DefinedOrganizationGalleryPostTag {

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => String, {nullable:false})
    galleryTagId!: string;

    @Field(() => DefinedOrganizationGalleryPost, {nullable:false})
    post?: DefinedOrganizationGalleryPost;

    @Field(() => DefinedOrganizationGalleryTag, {nullable:false})
    tag?: DefinedOrganizationGalleryTag;
}
