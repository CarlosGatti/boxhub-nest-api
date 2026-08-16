import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCreateNestedOneWithoutPostsInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-create-nested-one-without-posts.input';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateWithoutPostInput {

    @Field(() => DefinedOrganizationGalleryTagCreateNestedOneWithoutPostsInput, {nullable:false})
    tag!: DefinedOrganizationGalleryTagCreateNestedOneWithoutPostsInput;
}
