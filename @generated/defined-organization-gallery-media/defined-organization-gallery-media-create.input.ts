import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutGalleryMediaInput } from '../defined-organization/defined-organization-create-nested-one-without-gallery-media.input';
import { DefinedOrganizationGalleryPostCreateNestedOneWithoutMediaInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-create-nested-one-without-media.input';
import { DefinedOrganizationGalleryPostCreateNestedOneWithoutCoverMediaInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-create-nested-one-without-cover-media.input';

@InputType()
export class DefinedOrganizationGalleryMediaCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    position?: number;

    @Field(() => String, {nullable:true})
    kind?: string;

    @Field(() => String, {nullable:true})
    alt?: string;

    @Field(() => Int, {nullable:true})
    width?: number;

    @Field(() => Int, {nullable:true})
    height?: number;

    @Field(() => Int, {nullable:true})
    bytes?: number;

    @Field(() => String, {nullable:false})
    mime!: string;

    @Field(() => String, {nullable:false})
    storageKey!: string;

    @Field(() => String, {nullable:false})
    url!: string;

    @Field(() => String, {nullable:false})
    thumbUrl!: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutGalleryMediaInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateNestedOneWithoutMediaInput, {nullable:false})
    post!: DefinedOrganizationGalleryPostCreateNestedOneWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateNestedOneWithoutCoverMediaInput, {nullable:true})
    coverForPost?: DefinedOrganizationGalleryPostCreateNestedOneWithoutCoverMediaInput;
}
