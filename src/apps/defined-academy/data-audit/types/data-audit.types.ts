import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditFieldClassification } from '@generated/prisma/data-audit-field-classification.enum';
import { DataAuditFindingStatus } from '@generated/prisma/data-audit-finding-status.enum';
import { DataAuditRunStatus } from '@generated/prisma/data-audit-run-status.enum';

// Re-export generated enums for DTO validators (already registerEnumType'd).
export {
  DataAuditFieldClassification,
  DataAuditFindingStatus,
  DataAuditRunStatus,
  DataAuditFieldClassification as DataAuditFieldClassificationGql,
  DataAuditFindingStatus as DataAuditFindingStatusGql,
  DataAuditRunStatus as DataAuditRunStatusGql,
};

@ObjectType()
export class DataAuditRunType {
  @Field(() => Int)
  id: number;

  @Field(() => DataAuditRunStatus)
  status: DataAuditRunStatus;

  @Field()
  source: string;

  @Field(() => String, { nullable: true })
  sourceBaseUrl?: string | null;

  @Field(() => Date, { nullable: true })
  startedAt?: Date | null;

  @Field(() => Date, { nullable: true })
  completedAt?: Date | null;

  @Field(() => Date, { nullable: true })
  failedAt?: Date | null;

  @Field(() => Int, { nullable: true })
  requestedByUserId?: number | null;

  @Field(() => String, { nullable: true })
  requestedByName?: string | null;

  @Field(() => String, { nullable: true })
  requestedByEmail?: string | null;

  @Field(() => Int)
  requestCount: number;

  @Field(() => Int)
  profileCount: number;

  @Field(() => Int)
  agentCount: number;

  @Field(() => Int)
  lenderCount: number;

  @Field(() => Int)
  newProfileCount: number;

  @Field(() => Int)
  changedProfileCount: number;

  @Field(() => Int)
  removedProfileCount: number;

  @Field(() => Int)
  discrepancyCount: number;

  @Field(() => Int)
  exposureFindingCount: number;

  @Field(() => Int)
  schemaFieldCount: number;

  @Field(() => String, { nullable: true })
  errorMessage?: string | null;

  @Field(() => GraphQLJSON, { nullable: true })
  overviewMetrics?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  contentInsights?: unknown;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class DataAuditOverviewType {
  @Field(() => Date, { nullable: true })
  lastSuccessfulAuditAt?: Date | null;

  @Field(() => DataAuditRunStatus, { nullable: true })
  currentStatus?: DataAuditRunStatus | null;

  @Field(() => Int, { nullable: true })
  currentRunId?: number | null;

  @Field(() => GraphQLJSON, { nullable: true })
  overviewMetrics?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  contentInsights?: unknown;

  @Field(() => DataAuditRunType, { nullable: true })
  latestRun?: DataAuditRunType | null;
}

@ObjectType()
export class DataAuditProfileListItemType {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  auditRunId: number;

  @Field()
  sourceProfileId: string;

  @Field(() => String, { nullable: true })
  slug?: string | null;

  @Field(() => String, { nullable: true })
  displayName?: string | null;

  @Field(() => String, { nullable: true })
  avatarUrl?: string | null;

  @Field(() => String, { nullable: true })
  avatarPath?: string | null;

  @Field(() => String, { nullable: true })
  agentType?: string | null;

  @Field(() => String, { nullable: true })
  agencyName?: string | null;

  @Field(() => Float, { nullable: true })
  yearsInBusiness?: number | null;

  @Field(() => Float, { nullable: true })
  yearsInArea?: number | null;

  @Field(() => Float, { nullable: true })
  contractsCompleted?: number | null;

  @Field(() => GraphQLJSON, { nullable: true })
  states?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  cities?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  clientSpecializations?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  propertyTypes?: unknown;

  @Field(() => Boolean, { nullable: true })
  isVerified?: boolean | null;

  @Field(() => Boolean, { nullable: true })
  isPublic?: boolean | null;

  @Field(() => Boolean, { nullable: true })
  isProfileComplete?: boolean | null;

  @Field(() => Float, { nullable: true })
  profileCompleteness?: number | null;

  @Field()
  hasEmail: boolean;

  @Field()
  hasPhone: boolean;

  @Field()
  hasDocumentReferences: boolean;

  @Field(() => Int)
  documentReferenceCount: number;

  @Field(() => Int)
  findingCount: number;

  @Field(() => String, { nullable: true })
  highestSeverity?: string | null;
}

@ObjectType()
export class DataAuditProfileConnectionType {
  @Field(() => Int, { nullable: true })
  auditRunId?: number | null;

  @Field(() => Int)
  total: number;

  @Field(() => [DataAuditProfileListItemType])
  items: DataAuditProfileListItemType[];
}

@ObjectType()
export class DataAuditFindingProfileRefType {
  @Field(() => Int)
  id: number;

  @Field(() => String, { nullable: true })
  displayName?: string | null;

  @Field(() => String, { nullable: true })
  slug?: string | null;

  @Field(() => String, { nullable: true })
  agentType?: string | null;
}

@ObjectType()
export class DataAuditFindingType {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  auditRunId: number;

  @Field(() => Int, { nullable: true })
  profileId?: number | null;

  @Field()
  category: string;

  @Field()
  severity: string;

  @Field(() => DataAuditFindingStatus)
  status: DataAuditFindingStatus;

  @Field()
  ruleCode: string;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field(() => String, { nullable: true })
  fieldPath?: string | null;

  @Field(() => GraphQLJSON, { nullable: true })
  expectedValue?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  actualValue?: unknown;

  @Field(() => String, { nullable: true })
  recommendation?: string | null;

  @Field(() => String, { nullable: true })
  reviewNote?: string | null;

  @Field(() => Int, { nullable: true })
  reviewedByUserId?: number | null;

  @Field(() => Date, { nullable: true })
  reviewedAt?: Date | null;

  @Field()
  createdAt: Date;

  @Field(() => DataAuditFindingProfileRefType, { nullable: true })
  profile?: DataAuditFindingProfileRefType | null;
}

@ObjectType()
export class DataAuditProfileDetailType {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  auditRunId: number;

  @Field()
  sourceProfileId: string;

  @Field(() => String, { nullable: true })
  slug?: string | null;

  @Field(() => String, { nullable: true })
  firstName?: string | null;

  @Field(() => String, { nullable: true })
  lastName?: string | null;

  @Field(() => String, { nullable: true })
  displayName?: string | null;

  @Field(() => String, { nullable: true })
  avatarUrl?: string | null;

  @Field(() => String, { nullable: true })
  avatarPath?: string | null;

  @Field(() => String, { nullable: true })
  agentType?: string | null;

  @Field(() => String, { nullable: true })
  agencyName?: string | null;

  @Field(() => Float, { nullable: true })
  yearsInBusiness?: number | null;

  @Field(() => Float, { nullable: true })
  yearsInArea?: number | null;

  @Field(() => Float, { nullable: true })
  contractsCompleted?: number | null;

  @Field(() => GraphQLJSON, { nullable: true })
  states?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  cities?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  clientSpecializations?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  propertyTypes?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  pricePoints?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  loanTypes?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  certifications?: unknown;

  @Field(() => Int)
  documentReferenceCount: number;

  @Field(() => Boolean, { nullable: true })
  isPublic?: boolean | null;

  @Field(() => Boolean, { nullable: true })
  isVerified?: boolean | null;

  @Field(() => String, { nullable: true })
  verificationStatus?: string | null;

  @Field(() => Boolean, { nullable: true })
  isProfileComplete?: boolean | null;

  @Field(() => Float, { nullable: true })
  profileCompleteness?: number | null;

  @Field()
  hasEmail: boolean;

  @Field()
  hasPhone: boolean;

  @Field()
  hasVerificationNote: boolean;

  @Field()
  hasVerifiedBy: boolean;

  @Field()
  hasDocumentReferences: boolean;

  @Field()
  hasTokenLikeFields: boolean;

  @Field(() => GraphQLJSON, { nullable: true })
  normalizedPayload?: unknown;

  @Field(() => GraphQLJSON, { nullable: true })
  rawMasked?: unknown;

  @Field(() => [DataAuditFindingType])
  findings: DataAuditFindingType[];
}

@ObjectType()
export class DataAuditFindingConnectionType {
  @Field(() => Int, { nullable: true })
  auditRunId?: number | null;

  @Field(() => Int)
  total: number;

  @Field(() => [DataAuditFindingType])
  items: DataAuditFindingType[];
}

@ObjectType()
export class DataAuditSchemaFieldType {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  auditRunId: number;

  @Field()
  fieldPath: string;

  @Field(() => GraphQLJSON)
  detectedTypes: unknown;

  @Field(() => Int)
  occurrenceCount: number;

  @Field(() => Float)
  profileCoverage: number;

  @Field(() => DataAuditFieldClassification)
  classification: DataAuditFieldClassification;

  @Field(() => Boolean, { nullable: true })
  expectedPublic?: boolean | null;

  @Field(() => Boolean, { nullable: true })
  academyUseful?: boolean | null;

  @Field(() => String, { nullable: true })
  sampleValueMasked?: string | null;

  @Field(() => String, { nullable: true })
  notes?: string | null;
}
