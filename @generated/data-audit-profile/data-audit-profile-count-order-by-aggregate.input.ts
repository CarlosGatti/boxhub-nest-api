import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DataAuditProfileCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceProfileId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    firstName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lastName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    displayName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    agentType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    agencyName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    yearsInBusiness?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    yearsInArea?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    contractsCompleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    states?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cities?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    clientSpecializations?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    propertyTypes?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    pricePoints?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    loanTypes?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    certifications?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    documentReferenceCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isPublic?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isVerified?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    verificationStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isProfileComplete?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileCompleteness?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    hasEmail?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    hasPhone?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    hasVerificationNote?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    hasVerifiedBy?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    hasDocumentReferences?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    hasTokenLikeFields?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceCreatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceUpdatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    normalizedPayload?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    payloadHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;
}
