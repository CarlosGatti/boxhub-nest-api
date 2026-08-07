import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumIntegrationOAuthProviderFieldUpdateOperationsInput } from '../prisma/enum-integration-o-auth-provider-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { UserUpdateOneRequiredWithoutDefinedIntegrationOAuthStatesNestedInput } from '../user/user-update-one-required-without-defined-integration-o-auth-states-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedIntegrationOAuthStateUpdateWithoutOrganizationInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    token?: StringFieldUpdateOperationsInput;

    @Field(() => EnumIntegrationOAuthProviderFieldUpdateOperationsInput, {nullable:true})
    provider?: EnumIntegrationOAuthProviderFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    expiresAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneRequiredWithoutDefinedIntegrationOAuthStatesNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutDefinedIntegrationOAuthStatesNestedInput)
    user?: UserUpdateOneRequiredWithoutDefinedIntegrationOAuthStatesNestedInput;
}
