import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditRunOrderByWithRelationInput } from '../data-audit-run/data-audit-run-order-by-with-relation.input';
import { DataAuditFindingOrderByRelationAggregateInput } from '../data-audit-finding/data-audit-finding-order-by-relation-aggregate.input';

@InputType()
export class DataAuditProfileOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceProfileId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    sourceUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    slug?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    firstName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    lastName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    displayName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    agentType?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    agencyName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    yearsInBusiness?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    yearsInArea?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    contractsCompleted?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    states?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    cities?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    clientSpecializations?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    propertyTypes?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    pricePoints?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    loanTypes?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    certifications?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    documentReferenceCount?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    isPublic?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    isVerified?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    verificationStatus?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    isProfileComplete?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    profileCompleteness?: SortOrderInput;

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

    @Field(() => SortOrderInput, {nullable:true})
    sourceCreatedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    sourceUpdatedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    normalizedPayload?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    payloadHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditRunOrderByWithRelationInput, {nullable:true})
    auditRun?: DataAuditRunOrderByWithRelationInput;

    @Field(() => DataAuditFindingOrderByRelationAggregateInput, {nullable:true})
    findings?: DataAuditFindingOrderByRelationAggregateInput;
}
