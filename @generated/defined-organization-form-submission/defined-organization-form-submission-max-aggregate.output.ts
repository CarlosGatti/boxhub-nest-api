import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionStatus } from '../prisma/defined-organization-form-submission-status.enum';
import { DefinedOrganizationFormNotificationStatus } from '../prisma/defined-organization-form-notification-status.enum';

@ObjectType()
export class DefinedOrganizationFormSubmissionMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => String, {nullable:true})
    formKey?: string;

    @Field(() => DefinedOrganizationFormSubmissionStatus, {nullable:true})
    status?: keyof typeof DefinedOrganizationFormSubmissionStatus;

    @Field(() => String, {nullable:true})
    source?: string;

    @Field(() => String, {nullable:true})
    ipHash?: string;

    @Field(() => String, {nullable:true})
    userAgent?: string;

    @Field(() => DefinedOrganizationFormNotificationStatus, {nullable:true})
    notificationStatus?: keyof typeof DefinedOrganizationFormNotificationStatus;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
