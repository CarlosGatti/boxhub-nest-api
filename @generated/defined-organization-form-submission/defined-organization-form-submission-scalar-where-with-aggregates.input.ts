import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { JsonWithAggregatesFilter } from '../prisma/json-with-aggregates-filter.input';
import { EnumDefinedOrganizationFormSubmissionStatusWithAggregatesFilter } from '../prisma/enum-defined-organization-form-submission-status-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { EnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter } from '../prisma/enum-defined-organization-form-notification-status-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    organizationId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    formKey?: StringWithAggregatesFilter;

    @Field(() => JsonWithAggregatesFilter, {nullable:true})
    payload?: JsonWithAggregatesFilter;

    @Field(() => EnumDefinedOrganizationFormSubmissionStatusWithAggregatesFilter, {nullable:true})
    status?: EnumDefinedOrganizationFormSubmissionStatusWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    source?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    ipHash?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    userAgent?: StringNullableWithAggregatesFilter;

    @Field(() => EnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter, {nullable:true})
    notificationStatus?: EnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
