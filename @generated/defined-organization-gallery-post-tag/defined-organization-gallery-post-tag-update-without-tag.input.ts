import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-update-one-required-without-tags-nested.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpdateWithoutTagInput {

    @Field(() => DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput, {nullable:true})
    post?: DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput;
}
