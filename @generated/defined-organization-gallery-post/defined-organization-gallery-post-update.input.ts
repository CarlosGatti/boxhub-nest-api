import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { EnumDefinedOrganizationGalleryPostStatusFieldUpdateOperationsInput } from '../prisma/enum-defined-organization-gallery-post-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutGalleryPostsNestedInput } from '../defined-organization/defined-organization-update-one-required-without-gallery-posts-nested.input';
import { UserUpdateOneWithoutDefinedGalleryPostsCreatedNestedInput } from '../user/user-update-one-without-defined-gallery-posts-created-nested.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaUpdateOneWithoutCoverForPostNestedInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-update-one-without-cover-for-post-nested.input';
import { DefinedOrganizationGalleryMediaUpdateManyWithoutPostNestedInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-update-many-without-post-nested.input';
import { DefinedOrganizationGalleryPostTagUpdateManyWithoutPostNestedInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-update-many-without-post-nested.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    title?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    caption?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    eventDate?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    venue?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    city?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    stateCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    stateName?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    locationLabel?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumDefinedOrganizationGalleryPostStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumDefinedOrganizationGalleryPostStatusFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    sortOrder?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutGalleryPostsNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutGalleryPostsNestedInput;

    @Field(() => UserUpdateOneWithoutDefinedGalleryPostsCreatedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneWithoutDefinedGalleryPostsCreatedNestedInput)
    createdBy?: UserUpdateOneWithoutDefinedGalleryPostsCreatedNestedInput;

    @Field(() => DefinedOrganizationGalleryMediaUpdateOneWithoutCoverForPostNestedInput, {nullable:true})
    coverMedia?: DefinedOrganizationGalleryMediaUpdateOneWithoutCoverForPostNestedInput;

    @Field(() => DefinedOrganizationGalleryMediaUpdateManyWithoutPostNestedInput, {nullable:true})
    media?: DefinedOrganizationGalleryMediaUpdateManyWithoutPostNestedInput;

    @Field(() => DefinedOrganizationGalleryPostTagUpdateManyWithoutPostNestedInput, {nullable:true})
    tags?: DefinedOrganizationGalleryPostTagUpdateManyWithoutPostNestedInput;
}
