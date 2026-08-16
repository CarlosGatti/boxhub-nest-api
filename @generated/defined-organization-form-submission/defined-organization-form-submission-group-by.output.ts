import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DefinedOrganizationFormSubmissionStatus } from '../prisma/defined-organization-form-submission-status.enum';
import { DefinedOrganizationFormNotificationStatus } from '../prisma/defined-organization-form-notification-status.enum';
import { DefinedOrganizationFormSubmissionCountAggregate } from './defined-organization-form-submission-count-aggregate.output';
import { DefinedOrganizationFormSubmissionAvgAggregate } from './defined-organization-form-submission-avg-aggregate.output';
import { DefinedOrganizationFormSubmissionSumAggregate } from './defined-organization-form-submission-sum-aggregate.output';
import { DefinedOrganizationFormSubmissionMinAggregate } from './defined-organization-form-submission-min-aggregate.output';
import { DefinedOrganizationFormSubmissionMaxAggregate } from './defined-organization-form-submission-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationFormSubmissionGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    formKey!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    payload!: any;

    @Field(() => DefinedOrganizationFormSubmissionStatus, {nullable:false})
    status!: keyof typeof DefinedOrganizationFormSubmissionStatus;

    @Field(() => String, {nullable:true})
    source?: string;

    @Field(() => String, {nullable:true})
    ipHash?: string;

    @Field(() => String, {nullable:true})
    userAgent?: string;

    @Field(() => DefinedOrganizationFormNotificationStatus, {nullable:false})
    notificationStatus!: keyof typeof DefinedOrganizationFormNotificationStatus;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DefinedOrganizationFormSubmissionCountAggregate, {nullable:true})
    _count?: DefinedOrganizationFormSubmissionCountAggregate;

    @Field(() => DefinedOrganizationFormSubmissionAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationFormSubmissionAvgAggregate;

    @Field(() => DefinedOrganizationFormSubmissionSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationFormSubmissionSumAggregate;

    @Field(() => DefinedOrganizationFormSubmissionMinAggregate, {nullable:true})
    _min?: DefinedOrganizationFormSubmissionMinAggregate;

    @Field(() => DefinedOrganizationFormSubmissionMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationFormSubmissionMaxAggregate;
}
