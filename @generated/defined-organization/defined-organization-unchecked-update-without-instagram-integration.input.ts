import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-organization-member/defined-organization-member-unchecked-update-many-without-organization-nested.input';
import { DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-client/defined-client-unchecked-update-many-without-organization-nested.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateUncheckedUpdateManyWithoutOrganizationNestedInput } from '../defined-integration-o-auth-state/defined-integration-o-auth-state-unchecked-update-many-without-organization-nested.input';

@InputType()
export class DefinedOrganizationUncheckedUpdateWithoutInstagramIntegrationInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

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

    @Field(() => DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    members?: DefinedOrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    @Type(() => DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput)
    clients?: DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput;

    @Field(() => DefinedIntegrationOAuthStateUncheckedUpdateManyWithoutOrganizationNestedInput, {nullable:true})
    integrationOAuthStates?: DefinedIntegrationOAuthStateUncheckedUpdateManyWithoutOrganizationNestedInput;
}
