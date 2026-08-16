import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-member/defined-organization-member-unchecked-create-nested-many-without-organization.input';
import { DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-client/defined-client-unchecked-create-nested-many-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-unchecked-create-nested-one-without-organization.input';
import { DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-blog-post/defined-organization-blog-post-unchecked-create-nested-many-without-organization.input';
import { DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-unchecked-create-nested-many-without-organization.input';
import { DefinedOrganizationGalleryTagUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-unchecked-create-nested-many-without-organization.input';
import { DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-unchecked-create-nested-many-without-organization.input';
import { DefinedOrganizationFormDefinitionUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-form-definition/defined-organization-form-definition-unchecked-create-nested-many-without-organization.input';
import { DefinedOrganizationFormSubmissionUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-form-submission/defined-organization-form-submission-unchecked-create-nested-many-without-organization.input';

@InputType()
export class DefinedOrganizationUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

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

    @Field(() => DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    members?: DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput)
    clients?: DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput;

    @Field(() => DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    blogPosts?: DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    galleryPosts?: DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryTagUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    galleryTags?: DefinedOrganizationGalleryTagUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    galleryMedia?: DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationFormDefinitionUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    formDefinitions?: DefinedOrganizationFormDefinitionUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationFormSubmissionUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    formSubmissions?: DefinedOrganizationFormSubmissionUncheckedCreateNestedManyWithoutOrganizationInput;
}
