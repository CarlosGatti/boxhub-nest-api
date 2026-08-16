import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { EnumDefinedOrganizationFormSubmissionStatusFieldUpdateOperationsInput } from '../prisma/enum-defined-organization-form-submission-status-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumDefinedOrganizationFormNotificationStatusFieldUpdateOperationsInput } from '../prisma/enum-defined-organization-form-notification-status-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutFormSubmissionsNestedInput } from '../defined-organization/defined-organization-update-one-required-without-form-submissions-nested.input';

@InputType()
export class DefinedOrganizationFormSubmissionUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    formKey?: StringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => EnumDefinedOrganizationFormSubmissionStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumDefinedOrganizationFormSubmissionStatusFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    source?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    ipHash?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    userAgent?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumDefinedOrganizationFormNotificationStatusFieldUpdateOperationsInput, {nullable:true})
    notificationStatus?: EnumDefinedOrganizationFormNotificationStatusFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutFormSubmissionsNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutFormSubmissionsNestedInput;
}
