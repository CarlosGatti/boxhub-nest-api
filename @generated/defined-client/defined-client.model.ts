import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedClientType } from '../prisma/defined-client-type.enum';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { DefinedProject } from '../defined-project/defined-project.model';
import { DefinedInvoice } from '../defined-invoice/defined-invoice.model';
import { DefinedProposal } from '../defined-proposal/defined-proposal.model';
import { DefinedBrandingProject } from '../defined-branding-project/defined-branding-project.model';
import { DefinedInternalNote } from '../defined-internal-note/defined-internal-note.model';
import { DefinedIntakeForm } from '../defined-intake-form/defined-intake-form.model';
import { DefinedClientCount } from './defined-client-count.output';

@ObjectType()
export class DefinedClient {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => DefinedClientType, {nullable:false})
    type!: keyof typeof DefinedClientType;

    @Field(() => String, {nullable:true})
    companyName!: string | null;

    @Field(() => String, {nullable:true})
    legalName!: string | null;

    @Field(() => String, {nullable:false})
    contactName!: string;

    @Field(() => String, {nullable:false})
    email!: string;

    @Field(() => String, {nullable:true})
    phone!: string | null;

    @Field(() => String, {nullable:true})
    website!: string | null;

    @Field(() => String, {nullable:true})
    instagram!: string | null;

    @Field(() => String, {nullable:true})
    facebook!: string | null;

    @Field(() => String, {nullable:true})
    addressLine1!: string | null;

    @Field(() => String, {nullable:true})
    addressLine2!: string | null;

    @Field(() => String, {nullable:true})
    city!: string | null;

    @Field(() => String, {nullable:true})
    state!: string | null;

    @Field(() => String, {nullable:true})
    postalCode!: string | null;

    @Field(() => String, {nullable:true})
    country!: string | null;

    @Field(() => String, {nullable:true})
    businessType!: string | null;

    @Field(() => String, {nullable:true})
    serviceArea!: string | null;

    @Field(() => Int, {nullable:true})
    yearsInBusiness!: number | null;

    @Field(() => String, {nullable:true})
    notes!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => [DefinedProject], {nullable:true})
    projects?: Array<DefinedProject>;

    @Field(() => [DefinedInvoice], {nullable:true})
    invoices?: Array<DefinedInvoice>;

    @Field(() => [DefinedProposal], {nullable:true})
    proposals?: Array<DefinedProposal>;

    @Field(() => [DefinedBrandingProject], {nullable:true})
    brandingProjects?: Array<DefinedBrandingProject>;

    @Field(() => [DefinedInternalNote], {nullable:true})
    internalNotes?: Array<DefinedInternalNote>;

    @Field(() => [DefinedIntakeForm], {nullable:true})
    intakeForms?: Array<DefinedIntakeForm>;

    @Field(() => DefinedClientCount, {nullable:false})
    _count?: DefinedClientCount;
}
