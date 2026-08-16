import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DefinedOrganizationGalleryPostTagUpdateManyWithoutTagNestedInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-update-many-without-tag-nested.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateWithoutOrganizationInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationGalleryPostTagUpdateManyWithoutTagNestedInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagUpdateManyWithoutTagNestedInput;
}
