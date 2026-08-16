import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateNestedManyWithoutTagInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-create-nested-many-without-tag.input';

@InputType()
export class DefinedOrganizationGalleryTagCreateWithoutOrganizationInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => DefinedOrganizationGalleryPostTagCreateNestedManyWithoutTagInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagCreateNestedManyWithoutTagInput;
}
