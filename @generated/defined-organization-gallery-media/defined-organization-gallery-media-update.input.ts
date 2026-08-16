import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutGalleryMediaNestedInput } from '../defined-organization/defined-organization-update-one-required-without-gallery-media-nested.input';
import { DefinedOrganizationGalleryPostUpdateOneRequiredWithoutMediaNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-update-one-required-without-media-nested.input';
import { DefinedOrganizationGalleryPostUpdateOneWithoutCoverMediaNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-update-one-without-cover-media-nested.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    position?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    kind?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    alt?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    width?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    height?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    bytes?: NullableIntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    mime?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    storageKey?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    url?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    thumbUrl?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutGalleryMediaNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutGalleryMediaNestedInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateOneRequiredWithoutMediaNestedInput, {nullable:true})
    post?: DefinedOrganizationGalleryPostUpdateOneRequiredWithoutMediaNestedInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateOneWithoutCoverMediaNestedInput, {nullable:true})
    coverForPost?: DefinedOrganizationGalleryPostUpdateOneWithoutCoverMediaNestedInput;
}
