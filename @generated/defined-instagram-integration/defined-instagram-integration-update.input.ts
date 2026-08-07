import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutInstagramIntegrationNestedInput } from '../defined-organization/defined-organization-update-one-required-without-instagram-integration-nested.input';
import { UserUpdateOneWithoutDefinedInstagramIntegrationsConnectedNestedInput } from '../user/user-update-one-without-defined-instagram-integrations-connected-nested.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaUpdateManyWithoutIntegrationNestedInput } from '../defined-instagram-media/defined-instagram-media-update-many-without-integration-nested.input';

@InputType()
export class DefinedInstagramIntegrationUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    instagramUserId?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    username?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    profileUrl?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    accessTokenEncrypted?: StringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    enabled?: BoolFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    homepageEnabled?: BoolFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    homepageLimit?: IntFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    lastSyncAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    connectedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutInstagramIntegrationNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutInstagramIntegrationNestedInput;

    @Field(() => UserUpdateOneWithoutDefinedInstagramIntegrationsConnectedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneWithoutDefinedInstagramIntegrationsConnectedNestedInput)
    connectedBy?: UserUpdateOneWithoutDefinedInstagramIntegrationsConnectedNestedInput;

    @Field(() => DefinedInstagramMediaUpdateManyWithoutIntegrationNestedInput, {nullable:true})
    media?: DefinedInstagramMediaUpdateManyWithoutIntegrationNestedInput;
}
