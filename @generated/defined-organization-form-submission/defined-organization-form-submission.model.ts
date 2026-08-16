import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DefinedOrganizationFormSubmissionStatus } from '../prisma/defined-organization-form-submission-status.enum';
import { DefinedOrganizationFormNotificationStatus } from '../prisma/defined-organization-form-notification-status.enum';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';

@ObjectType()
export class DefinedOrganizationFormSubmission {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    formKey!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    payload!: any;

    @Field(() => DefinedOrganizationFormSubmissionStatus, {nullable:false,defaultValue:'NEW'})
    status!: keyof typeof DefinedOrganizationFormSubmissionStatus;

    @Field(() => String, {nullable:true})
    source!: string | null;

    @Field(() => String, {nullable:true})
    ipHash!: string | null;

    @Field(() => String, {nullable:true})
    userAgent!: string | null;

    @Field(() => DefinedOrganizationFormNotificationStatus, {nullable:false,defaultValue:'PENDING'})
    notificationStatus!: keyof typeof DefinedOrganizationFormNotificationStatus;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;
}
