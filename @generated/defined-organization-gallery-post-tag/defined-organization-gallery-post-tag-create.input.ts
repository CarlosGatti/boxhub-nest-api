import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-create-nested-one-without-tags.input';
import { DefinedOrganizationGalleryTagCreateNestedOneWithoutPostsInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-create-nested-one-without-posts.input';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateInput {

    @Field(() => DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput, {nullable:false})
    post!: DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryTagCreateNestedOneWithoutPostsInput, {nullable:false})
    tag!: DefinedOrganizationGalleryTagCreateNestedOneWithoutPostsInput;
}
