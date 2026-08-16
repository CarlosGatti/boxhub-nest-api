import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput } from '../defined-organization/defined-organization-create-nested-one-without-gallery-tags.input';
import { DefinedOrganizationGalleryPostTagCreateNestedManyWithoutTagInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-create-nested-many-without-tag.input';

@InputType()
export class DefinedOrganizationGalleryTagCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationGalleryPostTagCreateNestedManyWithoutTagInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagCreateNestedManyWithoutTagInput;
}
