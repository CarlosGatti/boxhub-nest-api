import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-update-one-required-without-posts-nested.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpdateWithoutPostInput {

    @Field(() => DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput, {nullable:true})
    tag?: DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput;
}
