import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedClientWhereInput } from './defined-client-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumDefinedClientTypeFilter } from '../prisma/enum-defined-client-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { DefinedProjectListRelationFilter } from '../defined-project/defined-project-list-relation-filter.input';
import { Type } from 'class-transformer';
import { DefinedInvoiceListRelationFilter } from '../defined-invoice/defined-invoice-list-relation-filter.input';
import { DefinedProposalListRelationFilter } from '../defined-proposal/defined-proposal-list-relation-filter.input';
import { DefinedBrandingProjectListRelationFilter } from '../defined-branding-project/defined-branding-project-list-relation-filter.input';
import { DefinedInternalNoteListRelationFilter } from '../defined-internal-note/defined-internal-note-list-relation-filter.input';
import { DefinedIntakeFormListRelationFilter } from '../defined-intake-form/defined-intake-form-list-relation-filter.input';

@InputType()
export class DefinedClientWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => [DefinedClientWhereInput], {nullable:true})
    AND?: Array<DefinedClientWhereInput>;

    @Field(() => [DefinedClientWhereInput], {nullable:true})
    OR?: Array<DefinedClientWhereInput>;

    @Field(() => [DefinedClientWhereInput], {nullable:true})
    NOT?: Array<DefinedClientWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => EnumDefinedClientTypeFilter, {nullable:true})
    type?: EnumDefinedClientTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    companyName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    legalName?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    contactName?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    email?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    phone?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    website?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    instagram?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    facebook?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    addressLine1?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    addressLine2?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    city?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    state?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    postalCode?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    country?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    businessType?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    serviceArea?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    yearsInBusiness?: IntNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    notes?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => DefinedProjectListRelationFilter, {nullable:true})
    @Type(() => DefinedProjectListRelationFilter)
    projects?: DefinedProjectListRelationFilter;

    @Field(() => DefinedInvoiceListRelationFilter, {nullable:true})
    @Type(() => DefinedInvoiceListRelationFilter)
    invoices?: DefinedInvoiceListRelationFilter;

    @Field(() => DefinedProposalListRelationFilter, {nullable:true})
    @Type(() => DefinedProposalListRelationFilter)
    proposals?: DefinedProposalListRelationFilter;

    @Field(() => DefinedBrandingProjectListRelationFilter, {nullable:true})
    brandingProjects?: DefinedBrandingProjectListRelationFilter;

    @Field(() => DefinedInternalNoteListRelationFilter, {nullable:true})
    internalNotes?: DefinedInternalNoteListRelationFilter;

    @Field(() => DefinedIntakeFormListRelationFilter, {nullable:true})
    intakeForms?: DefinedIntakeFormListRelationFilter;
}
