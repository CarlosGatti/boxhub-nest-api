import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateNestedManyWithoutOrganizationInput } from '../defined-organization-member/defined-organization-member-create-nested-many-without-organization.input';
import { DefinedClientCreateNestedManyWithoutOrganizationInput } from '../defined-client/defined-client-create-nested-many-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateNestedOneWithoutOrganizationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-create-nested-one-without-organization.input';
import { DefinedOrganizationBlogPostCreateNestedManyWithoutOrganizationInput } from '../defined-organization-blog-post/defined-organization-blog-post-create-nested-many-without-organization.input';
import { DefinedOrganizationGalleryPostCreateNestedManyWithoutOrganizationInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-create-nested-many-without-organization.input';
import { DefinedOrganizationGalleryTagCreateNestedManyWithoutOrganizationInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-create-nested-many-without-organization.input';
import { DefinedOrganizationGalleryMediaCreateNestedManyWithoutOrganizationInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-create-nested-many-without-organization.input';
import { DefinedOrganizationFormDefinitionCreateNestedManyWithoutOrganizationInput } from '../defined-organization-form-definition/defined-organization-form-definition-create-nested-many-without-organization.input';
import { DefinedOrganizationFormSubmissionCreateNestedManyWithoutOrganizationInput } from '../defined-organization-form-submission/defined-organization-form-submission-create-nested-many-without-organization.input';

@InputType()
export class DefinedOrganizationCreateInput {

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:true})
    legalName?: string;

    @Field(() => String, {nullable:true})
    website?: string;

    @Field(() => String, {nullable:true})
    timezone?: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationMemberCreateNestedManyWithoutOrganizationInput, {nullable:true})
    members?: DefinedOrganizationMemberCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedClientCreateNestedManyWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedClientCreateNestedManyWithoutOrganizationInput)
    clients?: DefinedClientCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateNestedOneWithoutOrganizationInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedCreateNestedOneWithoutOrganizationInput;

    @Field(() => DefinedOrganizationBlogPostCreateNestedManyWithoutOrganizationInput, {nullable:true})
    blogPosts?: DefinedOrganizationBlogPostCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryPostCreateNestedManyWithoutOrganizationInput, {nullable:true})
    galleryPosts?: DefinedOrganizationGalleryPostCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryTagCreateNestedManyWithoutOrganizationInput, {nullable:true})
    galleryTags?: DefinedOrganizationGalleryTagCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateNestedManyWithoutOrganizationInput, {nullable:true})
    galleryMedia?: DefinedOrganizationGalleryMediaCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationFormDefinitionCreateNestedManyWithoutOrganizationInput, {nullable:true})
    formDefinitions?: DefinedOrganizationFormDefinitionCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationFormSubmissionCreateNestedManyWithoutOrganizationInput, {nullable:true})
    formSubmissions?: DefinedOrganizationFormSubmissionCreateNestedManyWithoutOrganizationInput;
}
