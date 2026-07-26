import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { BoolNullableFilter } from '../prisma/bool-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DataAuditRunRelationFilter } from '../data-audit-run/data-audit-run-relation-filter.input';
import { DataAuditFindingListRelationFilter } from '../data-audit-finding/data-audit-finding-list-relation-filter.input';

@InputType()
export class DataAuditProfileWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => [DataAuditProfileWhereInput], {nullable:true})
    AND?: Array<DataAuditProfileWhereInput>;

    @Field(() => [DataAuditProfileWhereInput], {nullable:true})
    OR?: Array<DataAuditProfileWhereInput>;

    @Field(() => [DataAuditProfileWhereInput], {nullable:true})
    NOT?: Array<DataAuditProfileWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    sourceProfileId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sourceUserId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    slug?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    firstName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    lastName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    displayName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    agentType?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    agencyName?: StringNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    yearsInBusiness?: FloatNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    yearsInArea?: FloatNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    contractsCompleted?: FloatNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    states?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    cities?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    clientSpecializations?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    propertyTypes?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    pricePoints?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    loanTypes?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    certifications?: JsonNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    documentReferenceCount?: IntFilter;

    @Field(() => BoolNullableFilter, {nullable:true})
    isPublic?: BoolNullableFilter;

    @Field(() => BoolNullableFilter, {nullable:true})
    isVerified?: BoolNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    verificationStatus?: StringNullableFilter;

    @Field(() => BoolNullableFilter, {nullable:true})
    isProfileComplete?: BoolNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    profileCompleteness?: FloatNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    hasEmail?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    hasPhone?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    hasVerificationNote?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    hasVerifiedBy?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    hasDocumentReferences?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    hasTokenLikeFields?: BoolFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    sourceCreatedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    sourceUpdatedAt?: DateTimeNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    normalizedPayload?: JsonNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    payloadHash?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DataAuditRunRelationFilter, {nullable:true})
    auditRun?: DataAuditRunRelationFilter;

    @Field(() => DataAuditFindingListRelationFilter, {nullable:true})
    findings?: DataAuditFindingListRelationFilter;
}
