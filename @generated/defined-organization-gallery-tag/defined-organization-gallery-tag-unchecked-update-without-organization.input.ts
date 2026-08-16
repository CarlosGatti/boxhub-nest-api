import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-unchecked-update-many-without-tag-nested.input';

@InputType()
export class DefinedOrganizationGalleryTagUncheckedUpdateWithoutOrganizationInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput;
}
