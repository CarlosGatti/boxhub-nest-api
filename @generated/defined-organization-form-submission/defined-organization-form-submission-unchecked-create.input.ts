import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DefinedOrganizationFormSubmissionStatus } from '../prisma/defined-organization-form-submission-status.enum';
import { DefinedOrganizationFormNotificationStatus } from '../prisma/defined-organization-form-notification-status.enum';

@InputType()
export class DefinedOrganizationFormSubmissionUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    formKey!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    payload!: any;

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
