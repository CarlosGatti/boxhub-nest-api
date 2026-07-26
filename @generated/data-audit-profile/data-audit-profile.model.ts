import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditRun } from '../data-audit-run/data-audit-run.model';
import { DataAuditFinding } from '../data-audit-finding/data-audit-finding.model';
import { DataAuditProfileCount } from './data-audit-profile-count.output';

@ObjectType()
export class DataAuditProfile {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    sourceProfileId!: string;

    @Field(() => String, {nullable:true})
    sourceUserId!: string | null;

    @Field(() => String, {nullable:true})
    slug!: string | null;

    @Field(() => String, {nullable:true})
    firstName!: string | null;

    @Field(() => String, {nullable:true})
    lastName!: string | null;

    @Field(() => String, {nullable:true})
    displayName!: string | null;

    @Field(() => String, {nullable:true})
    agentType!: string | null;

    @Field(() => String, {nullable:true})
    agencyName!: string | null;

    @Field(() => Float, {nullable:true})
    yearsInBusiness!: number | null;

    @Field(() => Float, {nullable:true})
    yearsInArea!: number | null;

    @Field(() => Float, {nullable:true})
    contractsCompleted!: number | null;

    @Field(() => GraphQLJSON, {nullable:true})
    states!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    cities!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    clientSpecializations!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    propertyTypes!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    pricePoints!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    loanTypes!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    certifications!: any | null;

    @Field(() => Int, {nullable:false,defaultValue:0})
    documentReferenceCount!: number;

    @Field(() => Boolean, {nullable:true})
    isPublic!: boolean | null;

    @Field(() => Boolean, {nullable:true})
    isVerified!: boolean | null;

    @Field(() => String, {nullable:true})
    verificationStatus!: string | null;

    @Field(() => Boolean, {nullable:true})
    isProfileComplete!: boolean | null;

    @Field(() => Float, {nullable:true})
    profileCompleteness!: number | null;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    hasEmail!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    hasPhone!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    hasVerificationNote!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    hasVerifiedBy!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    hasDocumentReferences!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    hasTokenLikeFields!: boolean;

    @Field(() => Date, {nullable:true})
    sourceCreatedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    sourceUpdatedAt!: Date | null;

    @Field(() => GraphQLJSON, {nullable:true})
    normalizedPayload!: any | null;

    @Field(() => String, {nullable:false})
    payloadHash!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DataAuditRun, {nullable:false})
    auditRun?: DataAuditRun;

    @Field(() => [DataAuditFinding], {nullable:true})
    findings?: Array<DataAuditFinding>;

    @Field(() => DataAuditProfileCount, {nullable:false})
    _count?: DataAuditProfileCount;
}
