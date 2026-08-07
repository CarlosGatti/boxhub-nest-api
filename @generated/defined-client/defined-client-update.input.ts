import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { EnumDefinedClientTypeFieldUpdateOperationsInput } from '../prisma/enum-defined-client-type-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutClientsNestedInput } from '../defined-organization/defined-organization-update-one-required-without-clients-nested.input';
import { DefinedProjectUpdateManyWithoutClientNestedInput } from '../defined-project/defined-project-update-many-without-client-nested.input';
import { Type } from 'class-transformer';
import { DefinedInvoiceUpdateManyWithoutClientNestedInput } from '../defined-invoice/defined-invoice-update-many-without-client-nested.input';
import { DefinedProposalUpdateManyWithoutClientNestedInput } from '../defined-proposal/defined-proposal-update-many-without-client-nested.input';
import { DefinedBrandingProjectUpdateManyWithoutClientNestedInput } from '../defined-branding-project/defined-branding-project-update-many-without-client-nested.input';
import { DefinedInternalNoteUpdateManyWithoutClientNestedInput } from '../defined-internal-note/defined-internal-note-update-many-without-client-nested.input';
import { DefinedIntakeFormUpdateManyWithoutClientNestedInput } from '../defined-intake-form/defined-intake-form-update-many-without-client-nested.input';

@InputType()
export class DefinedClientUpdateInput {

    @Field(() => EnumDefinedClientTypeFieldUpdateOperationsInput, {nullable:true})
    type?: EnumDefinedClientTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    companyName?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    legalName?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    contactName?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    email?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    phone?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    website?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    instagram?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    facebook?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    addressLine1?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    addressLine2?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    city?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    state?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    postalCode?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    country?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    businessType?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    serviceArea?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    yearsInBusiness?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    notes?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutClientsNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutClientsNestedInput;

    @Field(() => DefinedProjectUpdateManyWithoutClientNestedInput, {nullable:true})
    @Type(() => DefinedProjectUpdateManyWithoutClientNestedInput)
    projects?: DefinedProjectUpdateManyWithoutClientNestedInput;

    @Field(() => DefinedInvoiceUpdateManyWithoutClientNestedInput, {nullable:true})
    @Type(() => DefinedInvoiceUpdateManyWithoutClientNestedInput)
    invoices?: DefinedInvoiceUpdateManyWithoutClientNestedInput;

    @Field(() => DefinedProposalUpdateManyWithoutClientNestedInput, {nullable:true})
    @Type(() => DefinedProposalUpdateManyWithoutClientNestedInput)
    proposals?: DefinedProposalUpdateManyWithoutClientNestedInput;

    @Field(() => DefinedBrandingProjectUpdateManyWithoutClientNestedInput, {nullable:true})
    brandingProjects?: DefinedBrandingProjectUpdateManyWithoutClientNestedInput;

    @Field(() => DefinedInternalNoteUpdateManyWithoutClientNestedInput, {nullable:true})
    internalNotes?: DefinedInternalNoteUpdateManyWithoutClientNestedInput;

    @Field(() => DefinedIntakeFormUpdateManyWithoutClientNestedInput, {nullable:true})
    intakeForms?: DefinedIntakeFormUpdateManyWithoutClientNestedInput;
}
