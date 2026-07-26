import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Int } from '@nestjs/graphql';
import { DataAuditRunCreateNestedOneWithoutProfilesInput } from '../data-audit-run/data-audit-run-create-nested-one-without-profiles.input';
import { DataAuditFindingCreateNestedManyWithoutProfileInput } from '../data-audit-finding/data-audit-finding-create-nested-many-without-profile.input';

@InputType()
export class DataAuditProfileCreateInput {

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

    @Field(() => Int, {nullable:true})
    documentReferenceCount?: number;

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

    @Field(() => Boolean, {nullable:true})
    hasEmail?: boolean;

    @Field(() => Boolean, {nullable:true})
    hasPhone?: boolean;

    @Field(() => Boolean, {nullable:true})
    hasVerificationNote?: boolean;

    @Field(() => Boolean, {nullable:true})
    hasVerifiedBy?: boolean;

    @Field(() => Boolean, {nullable:true})
    hasDocumentReferences?: boolean;

    @Field(() => Boolean, {nullable:true})
    hasTokenLikeFields?: boolean;

    @Field(() => Date, {nullable:true})
    sourceCreatedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    sourceUpdatedAt?: Date | string;

    @Field(() => GraphQLJSON, {nullable:true})
    normalizedPayload?: any;

    @Field(() => String, {nullable:false})
    payloadHash!: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DataAuditRunCreateNestedOneWithoutProfilesInput, {nullable:false})
    auditRun!: DataAuditRunCreateNestedOneWithoutProfilesInput;

    @Field(() => DataAuditFindingCreateNestedManyWithoutProfileInput, {nullable:true})
    findings?: DataAuditFindingCreateNestedManyWithoutProfileInput;
}
