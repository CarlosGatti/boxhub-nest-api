import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-member/defined-organization-member-unchecked-update-many-without-organization-nested.input';
import { DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-client/defined-client-unchecked-update-many-without-organization-nested.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedUncheckedUpdateOneWithoutOrganizationNestedInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-unchecked-update-one-without-organization-nested.input';
import { DefinedOrganizationBlogPostUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-blog-post/defined-organization-blog-post-unchecked-update-many-without-organization-nested.input';
import { DefinedOrganizationGalleryPostUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-unchecked-update-many-without-organization-nested.input';
import { DefinedOrganizationGalleryTagUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-unchecked-update-many-without-organization-nested.input';
import { DefinedOrganizationGalleryMediaUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-unchecked-update-many-without-organization-nested.input';
import { DefinedOrganizationFormDefinitionUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-form-definition/defined-organization-form-definition-unchecked-update-many-without-organization-nested.input';
import { DefinedOrganizationFormSubmissionUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-form-submission/defined-organization-form-submission-unchecked-update-many-without-organization-nested.input';

@InputType()
export class DefinedOrganizationUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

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

    @Field(() => DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    members?: DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    @Type(() => DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput)
    clients?: DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationInstagramFeedUncheckedUpdateOneWithoutOrganizationNestedInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedUncheckedUpdateOneWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationBlogPostUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    blogPosts?: DefinedOrganizationBlogPostUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationGalleryPostUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    galleryPosts?: DefinedOrganizationGalleryPostUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationGalleryTagUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    galleryTags?: DefinedOrganizationGalleryTagUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationGalleryMediaUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    galleryMedia?: DefinedOrganizationGalleryMediaUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationFormDefinitionUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    formDefinitions?: DefinedOrganizationFormDefinitionUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedOrganizationFormSubmissionUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    formSubmissions?: DefinedOrganizationFormSubmissionUncheckedUpdateManyWithoutOrganizationNestedInput;
}
