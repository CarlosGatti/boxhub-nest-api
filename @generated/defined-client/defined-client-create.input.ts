import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientType } from '../prisma/defined-client-type.enum';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutClientsInput } from '../defined-organization/defined-organization-create-nested-one-without-clients.input';
import { DefinedProjectCreateNestedManyWithoutClientInput } from '../defined-project/defined-project-create-nested-many-without-client.input';
import { Type } from 'class-transformer';
import { DefinedInvoiceCreateNestedManyWithoutClientInput } from '../defined-invoice/defined-invoice-create-nested-many-without-client.input';
import { DefinedProposalCreateNestedManyWithoutClientInput } from '../defined-proposal/defined-proposal-create-nested-many-without-client.input';
import { DefinedBrandingProjectCreateNestedManyWithoutClientInput } from '../defined-branding-project/defined-branding-project-create-nested-many-without-client.input';
import { DefinedInternalNoteCreateNestedManyWithoutClientInput } from '../defined-internal-note/defined-internal-note-create-nested-many-without-client.input';
import { DefinedIntakeFormCreateNestedManyWithoutClientInput } from '../defined-intake-form/defined-intake-form-create-nested-many-without-client.input';

@InputType()
export class DefinedClientCreateInput {

    @Field(() => DefinedClientType, {nullable:false})
    type!: keyof typeof DefinedClientType;

    @Field(() => String, {nullable:true})
    companyName?: string;

    @Field(() => String, {nullable:true})
    legalName?: string;

    @Field(() => String, {nullable:false})
    contactName!: string;

    @Field(() => String, {nullable:false})
    email!: string;

    @Field(() => String, {nullable:true})
    phone?: string;

    @Field(() => String, {nullable:true})
    website?: string;

    @Field(() => String, {nullable:true})
    instagram?: string;

    @Field(() => String, {nullable:true})
    facebook?: string;

    @Field(() => String, {nullable:true})
    addressLine1?: string;

    @Field(() => String, {nullable:true})
    addressLine2?: string;

    @Field(() => String, {nullable:true})
    city?: string;

    @Field(() => String, {nullable:true})
    state?: string;

    @Field(() => String, {nullable:true})
    postalCode?: string;

    @Field(() => String, {nullable:true})
    country?: string;

    @Field(() => String, {nullable:true})
    businessType?: string;

    @Field(() => String, {nullable:true})
    serviceArea?: string;

    @Field(() => Int, {nullable:true})
    yearsInBusiness?: number;

    @Field(() => String, {nullable:true})
    notes?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutClientsInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutClientsInput;

    @Field(() => DefinedProjectCreateNestedManyWithoutClientInput, {nullable:true})
    @Type(() => DefinedProjectCreateNestedManyWithoutClientInput)
    projects?: DefinedProjectCreateNestedManyWithoutClientInput;

    @Field(() => DefinedInvoiceCreateNestedManyWithoutClientInput, {nullable:true})
    @Type(() => DefinedInvoiceCreateNestedManyWithoutClientInput)
    invoices?: DefinedInvoiceCreateNestedManyWithoutClientInput;

    @Field(() => DefinedProposalCreateNestedManyWithoutClientInput, {nullable:true})
    @Type(() => DefinedProposalCreateNestedManyWithoutClientInput)
    proposals?: DefinedProposalCreateNestedManyWithoutClientInput;

    @Field(() => DefinedBrandingProjectCreateNestedManyWithoutClientInput, {nullable:true})
    brandingProjects?: DefinedBrandingProjectCreateNestedManyWithoutClientInput;

    @Field(() => DefinedInternalNoteCreateNestedManyWithoutClientInput, {nullable:true})
    internalNotes?: DefinedInternalNoteCreateNestedManyWithoutClientInput;

    @Field(() => DefinedIntakeFormCreateNestedManyWithoutClientInput, {nullable:true})
    intakeForms?: DefinedIntakeFormCreateNestedManyWithoutClientInput;
}
