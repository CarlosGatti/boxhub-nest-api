import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditProfileCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:false})
    sourceProfileId!: number;

    @Field(() => Int, {nullable:false})
    sourceUserId!: number;

    @Field(() => Int, {nullable:false})
    slug!: number;

    @Field(() => Int, {nullable:false})
    firstName!: number;

    @Field(() => Int, {nullable:false})
    lastName!: number;

    @Field(() => Int, {nullable:false})
    displayName!: number;

    @Field(() => Int, {nullable:false})
    agentType!: number;

    @Field(() => Int, {nullable:false})
    agencyName!: number;

    @Field(() => Int, {nullable:false})
    yearsInBusiness!: number;

    @Field(() => Int, {nullable:false})
    yearsInArea!: number;

    @Field(() => Int, {nullable:false})
    contractsCompleted!: number;

    @Field(() => Int, {nullable:false})
    states!: number;

    @Field(() => Int, {nullable:false})
    cities!: number;

    @Field(() => Int, {nullable:false})
    clientSpecializations!: number;

    @Field(() => Int, {nullable:false})
    propertyTypes!: number;

    @Field(() => Int, {nullable:false})
    pricePoints!: number;

    @Field(() => Int, {nullable:false})
    loanTypes!: number;

    @Field(() => Int, {nullable:false})
    certifications!: number;

    @Field(() => Int, {nullable:false})
    documentReferenceCount!: number;

    @Field(() => Int, {nullable:false})
    isPublic!: number;

    @Field(() => Int, {nullable:false})
    isVerified!: number;

    @Field(() => Int, {nullable:false})
    verificationStatus!: number;

    @Field(() => Int, {nullable:false})
    isProfileComplete!: number;

    @Field(() => Int, {nullable:false})
    profileCompleteness!: number;

    @Field(() => Int, {nullable:false})
    hasEmail!: number;

    @Field(() => Int, {nullable:false})
    hasPhone!: number;

    @Field(() => Int, {nullable:false})
    hasVerificationNote!: number;

    @Field(() => Int, {nullable:false})
    hasVerifiedBy!: number;

    @Field(() => Int, {nullable:false})
    hasDocumentReferences!: number;

    @Field(() => Int, {nullable:false})
    hasTokenLikeFields!: number;

    @Field(() => Int, {nullable:false})
    sourceCreatedAt!: number;

    @Field(() => Int, {nullable:false})
    sourceUpdatedAt!: number;

    @Field(() => Int, {nullable:false})
    normalizedPayload!: number;

    @Field(() => Int, {nullable:false})
    payloadHash!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
