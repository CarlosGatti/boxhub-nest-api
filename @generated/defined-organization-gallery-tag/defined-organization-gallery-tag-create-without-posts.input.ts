import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput } from '../defined-organization/defined-organization-create-nested-one-without-gallery-tags.input';

@InputType()
export class DefinedOrganizationGalleryTagCreateWithoutPostsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput;
}
