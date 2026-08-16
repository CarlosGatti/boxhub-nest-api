import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationMemberUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-member/defined-organization-member-update-many-without-organization-nested.input';
import { DefinedClientUpdateManyWithoutOrganizationNestedInput } from '../defined-client/defined-client-update-many-without-organization-nested.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedUpdateOneWithoutOrganizationNestedInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-update-one-without-organization-nested.input';
import { DefinedOrganizationBlogPostUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-blog-post/defined-organization-blog-post-update-many-without-organization-nested.input';
import { DefinedOrganizationGalleryPostUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-update-many-without-organization-nested.input';
import { DefinedOrganizationGalleryTagUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-update-many-without-organization-nested.input';
import { DefinedOrganizationGalleryMediaUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-update-many-without-organization-nested.input';
import { DefinedOrganizationFormDefinitionUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-form-definition/defined-organization-form-definition-update-many-without-organization-nested.input';
import { DefinedOrganizationFormSubmissionUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-form-submission/defined-organization-form-submission-update-many-without-organization-nested.input';

@InputType()
export class DefinedOrganizationUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    legalName?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    website?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    timezone?: NullableStringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationMemberUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    members?: DefinedOrganizationMemberUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedClientUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    @Type(() => DefinedClientUpdateManyWithoutOrganizationNestedInput)
    clients?: DefinedClientUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationInstagramFeedUpdateOneWithoutOrganizationNestedInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedUpdateOneWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationBlogPostUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    blogPosts?: DefinedOrganizationBlogPostUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    galleryPosts?: DefinedOrganizationGalleryPostUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationGalleryTagUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    galleryTags?: DefinedOrganizationGalleryTagUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationGalleryMediaUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    galleryMedia?: DefinedOrganizationGalleryMediaUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationFormDefinitionUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    formDefinitions?: DefinedOrganizationFormDefinitionUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationFormSubmissionUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    formSubmissions?: DefinedOrganizationFormSubmissionUpdateManyWithoutOrganizationNestedInput;
}
