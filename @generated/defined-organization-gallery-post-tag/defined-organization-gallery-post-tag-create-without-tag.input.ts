import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-create-nested-one-without-tags.input';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateWithoutTagInput {

    @Field(() => DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput, {nullable:false})
    post!: DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput;
}
