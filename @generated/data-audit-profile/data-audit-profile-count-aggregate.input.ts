import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditProfileCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    sourceProfileId?: true;

    @Field(() => Boolean, {nullable:true})
    sourceUserId?: true;

    @Field(() => Boolean, {nullable:true})
    slug?: true;

    @Field(() => Boolean, {nullable:true})
    firstName?: true;

    @Field(() => Boolean, {nullable:true})
    lastName?: true;

    @Field(() => Boolean, {nullable:true})
    displayName?: true;

    @Field(() => Boolean, {nullable:true})
    agentType?: true;

    @Field(() => Boolean, {nullable:true})
    agencyName?: true;

    @Field(() => Boolean, {nullable:true})
    yearsInBusiness?: true;

    @Field(() => Boolean, {nullable:true})
    yearsInArea?: true;

    @Field(() => Boolean, {nullable:true})
    contractsCompleted?: true;

    @Field(() => Boolean, {nullable:true})
    states?: true;

    @Field(() => Boolean, {nullable:true})
    cities?: true;

    @Field(() => Boolean, {nullable:true})
    clientSpecializations?: true;

    @Field(() => Boolean, {nullable:true})
    propertyTypes?: true;

    @Field(() => Boolean, {nullable:true})
    pricePoints?: true;

    @Field(() => Boolean, {nullable:true})
    loanTypes?: true;

    @Field(() => Boolean, {nullable:true})
    certifications?: true;

    @Field(() => Boolean, {nullable:true})
    documentReferenceCount?: true;

    @Field(() => Boolean, {nullable:true})
    isPublic?: true;

    @Field(() => Boolean, {nullable:true})
    isVerified?: true;

    @Field(() => Boolean, {nullable:true})
    verificationStatus?: true;

    @Field(() => Boolean, {nullable:true})
    isProfileComplete?: true;

    @Field(() => Boolean, {nullable:true})
    profileCompleteness?: true;

    @Field(() => Boolean, {nullable:true})
    hasEmail?: true;

    @Field(() => Boolean, {nullable:true})
    hasPhone?: true;

    @Field(() => Boolean, {nullable:true})
    hasVerificationNote?: true;

    @Field(() => Boolean, {nullable:true})
    hasVerifiedBy?: true;

    @Field(() => Boolean, {nullable:true})
    hasDocumentReferences?: true;

    @Field(() => Boolean, {nullable:true})
    hasTokenLikeFields?: true;

    @Field(() => Boolean, {nullable:true})
    sourceCreatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    sourceUpdatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    normalizedPayload?: true;

    @Field(() => Boolean, {nullable:true})
    payloadHash?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
