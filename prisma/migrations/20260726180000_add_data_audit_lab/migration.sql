-- Data Audit Lab
CREATE TYPE "DataAuditRunStatus" AS ENUM ('PENDING', 'RUNNING', 'COMPLETED', 'FAILED');
CREATE TYPE "DataAuditFindingCategory" AS ENUM ('DATA_CONFLICT', 'MISSING_DATA', 'DUPLICATE', 'INVALID_FORMAT', 'VISIBILITY_MISMATCH', 'SCHEMA_DRIFT', 'PUBLIC_DATA_EXPOSURE', 'POTENTIAL_SECURITY_EXPOSURE');
CREATE TYPE "DataAuditFindingSeverity" AS ENUM ('INFO', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL');
CREATE TYPE "DataAuditFindingStatus" AS ENUM ('OPEN', 'REVIEWED', 'ACCEPTED_RISK', 'FALSE_POSITIVE', 'FIXED');
CREATE TYPE "DataAuditFieldClassification" AS ENUM ('PUBLIC', 'PERSONAL', 'INTERNAL', 'SENSITIVE', 'SECURITY_RELEVANT', 'UNKNOWN');

CREATE TABLE "DataAuditRun" (
    "id" SERIAL NOT NULL,
    "status" "DataAuditRunStatus" NOT NULL DEFAULT 'PENDING',
    "source" TEXT NOT NULL DEFAULT 'REQUEST_PUBLIC_API',
    "sourceBaseUrl" TEXT,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "failedAt" TIMESTAMP(3),
    "requestedByUserId" INTEGER,
    "requestCount" INTEGER NOT NULL DEFAULT 0,
    "profileCount" INTEGER NOT NULL DEFAULT 0,
    "agentCount" INTEGER NOT NULL DEFAULT 0,
    "lenderCount" INTEGER NOT NULL DEFAULT 0,
    "newProfileCount" INTEGER NOT NULL DEFAULT 0,
    "changedProfileCount" INTEGER NOT NULL DEFAULT 0,
    "removedProfileCount" INTEGER NOT NULL DEFAULT 0,
    "discrepancyCount" INTEGER NOT NULL DEFAULT 0,
    "exposureFindingCount" INTEGER NOT NULL DEFAULT 0,
    "schemaFieldCount" INTEGER NOT NULL DEFAULT 0,
    "errorMessage" TEXT,
    "overviewMetrics" JSONB,
    "contentInsights" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DataAuditRun_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DataAuditSnapshot" (
    "id" SERIAL NOT NULL,
    "auditRunId" INTEGER NOT NULL,
    "sourceEndpoint" TEXT NOT NULL,
    "sourceRecordId" TEXT,
    "sourceRecordType" TEXT,
    "payloadHash" TEXT NOT NULL,
    "rawPayload" JSONB NOT NULL,
    "fetchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DataAuditSnapshot_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DataAuditProfile" (
    "id" SERIAL NOT NULL,
    "auditRunId" INTEGER NOT NULL,
    "sourceProfileId" TEXT NOT NULL,
    "sourceUserId" TEXT,
    "slug" TEXT,
    "firstName" TEXT,
    "lastName" TEXT,
    "displayName" TEXT,
    "agentType" TEXT,
    "agencyName" TEXT,
    "yearsInBusiness" DOUBLE PRECISION,
    "yearsInArea" DOUBLE PRECISION,
    "contractsCompleted" DOUBLE PRECISION,
    "states" JSONB,
    "cities" JSONB,
    "clientSpecializations" JSONB,
    "propertyTypes" JSONB,
    "pricePoints" JSONB,
    "loanTypes" JSONB,
    "certifications" JSONB,
    "documentReferenceCount" INTEGER NOT NULL DEFAULT 0,
    "isPublic" BOOLEAN,
    "isVerified" BOOLEAN,
    "verificationStatus" TEXT,
    "isProfileComplete" BOOLEAN,
    "profileCompleteness" DOUBLE PRECISION,
    "hasEmail" BOOLEAN NOT NULL DEFAULT false,
    "hasPhone" BOOLEAN NOT NULL DEFAULT false,
    "hasVerificationNote" BOOLEAN NOT NULL DEFAULT false,
    "hasVerifiedBy" BOOLEAN NOT NULL DEFAULT false,
    "hasDocumentReferences" BOOLEAN NOT NULL DEFAULT false,
    "hasTokenLikeFields" BOOLEAN NOT NULL DEFAULT false,
    "sourceCreatedAt" TIMESTAMP(3),
    "sourceUpdatedAt" TIMESTAMP(3),
    "normalizedPayload" JSONB,
    "payloadHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DataAuditProfile_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DataAuditSchemaField" (
    "id" SERIAL NOT NULL,
    "auditRunId" INTEGER NOT NULL,
    "fieldPath" TEXT NOT NULL,
    "detectedTypes" JSONB NOT NULL,
    "occurrenceCount" INTEGER NOT NULL DEFAULT 0,
    "profileCoverage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "classification" "DataAuditFieldClassification" NOT NULL DEFAULT 'UNKNOWN',
    "expectedPublic" BOOLEAN,
    "academyUseful" BOOLEAN,
    "sampleValueMasked" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DataAuditSchemaField_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DataAuditFinding" (
    "id" SERIAL NOT NULL,
    "auditRunId" INTEGER NOT NULL,
    "profileId" INTEGER,
    "category" "DataAuditFindingCategory" NOT NULL,
    "severity" "DataAuditFindingSeverity" NOT NULL,
    "status" "DataAuditFindingStatus" NOT NULL DEFAULT 'OPEN',
    "ruleCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "fieldPath" TEXT,
    "expectedValue" JSONB,
    "actualValue" JSONB,
    "evidence" JSONB,
    "recommendation" TEXT,
    "reviewedByUserId" INTEGER,
    "reviewedAt" TIMESTAMP(3),
    "reviewNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DataAuditFinding_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "DataAuditRun_status_idx" ON "DataAuditRun"("status");
CREATE INDEX "DataAuditRun_createdAt_idx" ON "DataAuditRun"("createdAt");
CREATE INDEX "DataAuditRun_requestedByUserId_idx" ON "DataAuditRun"("requestedByUserId");
CREATE INDEX "DataAuditSnapshot_auditRunId_idx" ON "DataAuditSnapshot"("auditRunId");
CREATE INDEX "DataAuditSnapshot_sourceRecordId_idx" ON "DataAuditSnapshot"("sourceRecordId");
CREATE INDEX "DataAuditSnapshot_payloadHash_idx" ON "DataAuditSnapshot"("payloadHash");
CREATE INDEX "DataAuditProfile_auditRunId_idx" ON "DataAuditProfile"("auditRunId");
CREATE INDEX "DataAuditProfile_sourceProfileId_idx" ON "DataAuditProfile"("sourceProfileId");
CREATE INDEX "DataAuditProfile_slug_idx" ON "DataAuditProfile"("slug");
CREATE INDEX "DataAuditProfile_agentType_idx" ON "DataAuditProfile"("agentType");
CREATE INDEX "DataAuditProfile_auditRunId_agentType_idx" ON "DataAuditProfile"("auditRunId", "agentType");
CREATE UNIQUE INDEX "DataAuditSchemaField_auditRunId_fieldPath_key" ON "DataAuditSchemaField"("auditRunId", "fieldPath");
CREATE INDEX "DataAuditSchemaField_auditRunId_idx" ON "DataAuditSchemaField"("auditRunId");
CREATE INDEX "DataAuditSchemaField_classification_idx" ON "DataAuditSchemaField"("classification");
CREATE INDEX "DataAuditFinding_auditRunId_idx" ON "DataAuditFinding"("auditRunId");
CREATE INDEX "DataAuditFinding_profileId_idx" ON "DataAuditFinding"("profileId");
CREATE INDEX "DataAuditFinding_category_idx" ON "DataAuditFinding"("category");
CREATE INDEX "DataAuditFinding_severity_idx" ON "DataAuditFinding"("severity");
CREATE INDEX "DataAuditFinding_status_idx" ON "DataAuditFinding"("status");
CREATE INDEX "DataAuditFinding_ruleCode_idx" ON "DataAuditFinding"("ruleCode");

ALTER TABLE "DataAuditSnapshot" ADD CONSTRAINT "DataAuditSnapshot_auditRunId_fkey" FOREIGN KEY ("auditRunId") REFERENCES "DataAuditRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DataAuditProfile" ADD CONSTRAINT "DataAuditProfile_auditRunId_fkey" FOREIGN KEY ("auditRunId") REFERENCES "DataAuditRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DataAuditSchemaField" ADD CONSTRAINT "DataAuditSchemaField_auditRunId_fkey" FOREIGN KEY ("auditRunId") REFERENCES "DataAuditRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DataAuditFinding" ADD CONSTRAINT "DataAuditFinding_auditRunId_fkey" FOREIGN KEY ("auditRunId") REFERENCES "DataAuditRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DataAuditFinding" ADD CONSTRAINT "DataAuditFinding_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "DataAuditProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;
