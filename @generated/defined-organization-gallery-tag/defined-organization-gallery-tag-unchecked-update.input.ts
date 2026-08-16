import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-unchecked-update-many-without-tag-nested.input';

@InputType()
export class DefinedOrganizationGalleryTagUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    organizationId?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput;
}
