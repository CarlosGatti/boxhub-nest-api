import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditProfileCountAggregate } from './data-audit-profile-count-aggregate.output';
import { DataAuditProfileAvgAggregate } from './data-audit-profile-avg-aggregate.output';
import { DataAuditProfileSumAggregate } from './data-audit-profile-sum-aggregate.output';
import { DataAuditProfileMinAggregate } from './data-audit-profile-min-aggregate.output';
import { DataAuditProfileMaxAggregate } from './data-audit-profile-max-aggregate.output';

@ObjectType()
export class DataAuditProfileGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    sourceProfileId!: string;

    @Field(() => String, {nullable:true})
    sourceUserId?: string;

    @Field(() => String, {nullable:true})
    slug?: string;

    @Field(() => String, {nullable:true})
    firstName?: string;

    @Field(() => String, {nullable:true})
    lastName?: string;

    @Field(() => String, {nullable:true})
    displayName?: string;

    @Field(() => String, {nullable:true})
    agentType?: string;

    @Field(() => String, {nullable:true})
    agencyName?: string;

    @Field(() => Float, {nullable:true})
    yearsInBusiness?: number;

    @Field(() => Float, {nullable:true})
    yearsInArea?: number;

    @Field(() => Float, {nullable:true})
    contractsCompleted?: number;

    @Field(() => GraphQLJSON, {nullable:true})
    states?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    cities?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    clientSpecializations?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    propertyTypes?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    pricePoints?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    loanTypes?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    certifications?: any;

    @Field(() => Int, {nullable:false})
    documentReferenceCount!: number;

    @Field(() => Boolean, {nullable:true})
    isPublic?: boolean;

    @Field(() => Boolean, {nullable:true})
    isVerified?: boolean;

    @Field(() => String, {nullable:true})
    verificationStatus?: string;

    @Field(() => Boolean, {nullable:true})
    isProfileComplete?: boolean;

    @Field(() => Float, {nullable:true})
    profileCompleteness?: number;

    @Field(() => Boolean, {nullable:false})
    hasEmail!: boolean;

    @Field(() => Boolean, {nullable:false})
    hasPhone!: boolean;

    @Field(() => Boolean, {nullable:false})
    hasVerificationNote!: boolean;

    @Field(() => Boolean, {nullable:false})
    hasVerifiedBy!: boolean;

    @Field(() => Boolean, {nullable:false})
    hasDocumentReferences!: boolean;

    @Field(() => Boolean, {nullable:false})
    hasTokenLikeFields!: boolean;

    @Field(() => Date, {nullable:true})
    sourceCreatedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    sourceUpdatedAt?: Date | string;

    @Field(() => GraphQLJSON, {nullable:true})
    normalizedPayload?: any;

    @Field(() => String, {nullable:false})
    payloadHash!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DataAuditProfileCountAggregate, {nullable:true})
    _count?: DataAuditProfileCountAggregate;

    @Field(() => DataAuditProfileAvgAggregate, {nullable:true})
    _avg?: DataAuditProfileAvgAggregate;

    @Field(() => DataAuditProfileSumAggregate, {nullable:true})
    _sum?: DataAuditProfileSumAggregate;

    @Field(() => DataAuditProfileMinAggregate, {nullable:true})
    _min?: DataAuditProfileMinAggregate;

    @Field(() => DataAuditProfileMaxAggregate, {nullable:true})
    _max?: DataAuditProfileMaxAggregate;
}
