import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput } from '../defined-organization/defined-organization-update-one-required-without-gallery-tags-nested.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateWithoutPostsInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput;
}
