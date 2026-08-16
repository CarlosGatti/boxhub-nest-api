import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { EnumDefinedOrganizationFormSubmissionStatusFilter } from '../prisma/enum-defined-organization-form-submission-status-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumDefinedOrganizationFormNotificationStatusFilter } from '../prisma/enum-defined-organization-form-notification-status-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationFormSubmissionScalarWhereInput {

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationFormSubmissionScalarWhereInput>;

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationFormSubmissionScalarWhereInput>;

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationFormSubmissionScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
