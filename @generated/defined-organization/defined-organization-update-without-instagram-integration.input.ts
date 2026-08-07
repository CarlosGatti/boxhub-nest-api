import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationMemberUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-member/defined-organization-member-update-many-without-organization-nested.input';
import { DefinedClientUpdateManyWithoutOrganizationNestedInput } from '../defined-client/defined-client-update-many-without-organization-nested.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateUpdateManyWithoutOrganizationNestedInput } from '../defined-integration-o-auth-state/defined-integration-o-auth-state-update-many-without-organization-nested.input';

@InputType()
export class DefinedOrganizationUpdateWithoutInstagramIntegrationInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    legalName?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    website?: NullableStringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationMemberUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    members?: DefinedOrganizationMemberUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedClientUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    @Type(() => DefinedClientUpdateManyWithoutOrganizationNestedInput)
    clients?: DefinedClientUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedIntegrationOAuthStateUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    integrationOAuthStates?: DefinedIntegrationOAuthStateUpdateManyWithoutOrganizationNestedInput;
}
