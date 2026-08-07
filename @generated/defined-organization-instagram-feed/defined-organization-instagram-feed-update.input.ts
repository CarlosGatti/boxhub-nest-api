import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutInstagramFeedNestedInput } from '../defined-organization/defined-organization-update-one-required-without-instagram-feed-nested.input';
import { DefinedOrganizationInstagramItemUpdateManyWithoutFeedNestedInput } from '../defined-organization-instagram-item/defined-organization-instagram-item-update-many-without-feed-nested.input';

@InputType()
export class DefinedOrganizationInstagramFeedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    homepageEnabled?: BoolFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    homepageLimit?: IntFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    username?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    profileUrl?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutInstagramFeedNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutInstagramFeedNestedInput;

    @Field(() => DefinedOrganizationInstagramItemUpdateManyWithoutFeedNestedInput, {nullable:true})
    items?: DefinedOrganizationInstagramItemUpdateManyWithoutFeedNestedInput;
}
