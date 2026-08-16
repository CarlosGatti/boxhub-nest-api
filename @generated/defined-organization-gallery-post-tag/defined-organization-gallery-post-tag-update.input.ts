import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-update-one-required-without-tags-nested.input';
import { DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-update-one-required-without-posts-nested.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpdateInput {

    @Field(() => DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput, {nullable:true})
    post?: DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput;

    @Field(() => DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput, {nullable:true})
    tag?: DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput;
}
