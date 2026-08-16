import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionWhereInput } from './defined-organization-form-submission-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { EnumDefinedOrganizationFormSubmissionStatusFilter } from '../prisma/enum-defined-organization-form-submission-status-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumDefinedOrganizationFormNotificationStatusFilter } from '../prisma/enum-defined-organization-form-notification-status-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';

@InputType()
export class DefinedOrganizationFormSubmissionWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [DefinedOrganizationFormSubmissionWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationFormSubmissionWhereInput>;

    @Field(() => [DefinedOrganizationFormSubmissionWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationFormSubmissionWhereInput>;

    @Field(() => [DefinedOrganizationFormSubmissionWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationFormSubmissionWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    formKey?: StringFilter;

    @Field(() => JsonFilter, {nullable:true})
    payload?: JsonFilter;

    @Field(() => EnumDefinedOrganizationFormSubmissionStatusFilter, {nullable:true})
    status?: EnumDefinedOrganizationFormSubmissionStatusFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    source?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    ipHash?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    userAgent?: StringNullableFilter;

    @Field(() => EnumDefinedOrganizationFormNotificationStatusFilter, {nullable:true})
    notificationStatus?: EnumDefinedOrganizationFormNotificationStatusFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;
}
