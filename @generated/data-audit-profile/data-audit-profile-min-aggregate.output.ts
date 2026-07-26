import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditProfileMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => String, {nullable:true})
    sourceProfileId?: string;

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

    @Field(() => String, {nullable:true})
    payloadHash?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
