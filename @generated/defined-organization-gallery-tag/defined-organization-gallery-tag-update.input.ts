import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput } from '../defined-organization/defined-organization-update-one-required-without-gallery-tags-nested.input';
import { DefinedOrganizationGalleryPostTagUpdateManyWithoutTagNestedInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-update-many-without-tag-nested.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput;

    @Field(() => DefinedOrganizationGalleryPostTagUpdateManyWithoutTagNestedInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagUpdateManyWithoutTagNestedInput;
}
