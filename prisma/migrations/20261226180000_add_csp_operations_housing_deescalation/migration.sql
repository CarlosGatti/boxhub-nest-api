-- CSP Operations: housing, accountability, de-escalation, display (additive)

-- CreateEnum
CREATE TYPE "CspFacilityRole" AS ENUM ('FACILITY_ADMIN', 'HOUSING_ADMIN', 'HOUSING_VIEWER', 'DEESCALATION_COORDINATOR', 'DEESCALATION_VIEWER', 'DISPLAY_OPERATOR');
CREATE TYPE "CspAdministrativeAreaType" AS ENUM ('INTAKE', 'MEDICAL_HOLD', 'OTHER');
CREATE TYPE "CspHousingTierKind" AS ENUM ('LOWER', 'UPPER', 'OTHER');
CREATE TYPE "CspInmateRecordStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'ARCHIVED');
CREATE TYPE "CspInmateTemporaryStatusKind" AS ENUM ('ON_GROUND', 'OFF_GROUND', 'OTHER');
CREATE TYPE "CspAccountabilitySnapshotSource" AS ENUM ('MANUAL', 'CALCULATED', 'IMPORT');
CREATE TYPE "CspDeescalationStatus" AS ENUM ('REQUESTED', 'PENDING_REVIEW', 'WAITING', 'APPROVED', 'IN_PROGRESS', 'PENDING_HANDOFF', 'COMPLETED', 'CANCELLED', 'REFERRED');
CREATE TYPE "CspDisplayPrivacyMode" AS ENUM ('AGGREGATE_ONLY', 'DE_IDENTIFIED_DEMO');
CREATE TYPE "CspDisplayTheme" AS ENUM ('DARK');

-- CreateTable
CREATE TABLE "CspOperationsFacility" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "timezone" TEXT NOT NULL DEFAULT 'America/Denver',
    "scheduleUnitId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CspOperationsFacility_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspFacilityMember" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "role" "CspFacilityRole" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CspFacilityMember_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspAdministrativeArea" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "areaType" "CspAdministrativeAreaType" NOT NULL DEFAULT 'OTHER',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CspAdministrativeArea_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspHousingPod" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CspHousingPod_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspHousingDayroom" (
    "id" TEXT NOT NULL,
    "podId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CspHousingDayroom_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspHousingTier" (
    "id" TEXT NOT NULL,
    "dayroomId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "tierKind" "CspHousingTierKind" NOT NULL DEFAULT 'OTHER',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CspHousingTier_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspHousingCell" (
    "id" TEXT NOT NULL,
    "tierId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL DEFAULT 1,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CspHousingCell_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspInmate" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "institutionalId" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "recordStatus" "CspInmateRecordStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "archivedAt" TIMESTAMP(3),

    CONSTRAINT "CspInmate_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspHousingAssignment" (
    "id" TEXT NOT NULL,
    "inmateId" TEXT NOT NULL,
    "cellId" TEXT NOT NULL,
    "startedAt" DATE NOT NULL,
    "endedAt" DATE,
    "verifiedAt" TIMESTAMP(3),
    "verifiedByUserId" INTEGER,
    "note" TEXT,

    CONSTRAINT "CspHousingAssignment_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspInmateTemporaryStatus" (
    "id" TEXT NOT NULL,
    "inmateId" TEXT NOT NULL,
    "statusKind" "CspInmateTemporaryStatusKind" NOT NULL,
    "effectiveAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "note" TEXT,

    CONSTRAINT "CspInmateTemporaryStatus_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspAccountabilitySnapshot" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "capturedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "onGround" INTEGER NOT NULL,
    "offGround" INTEGER NOT NULL,
    "headcount" INTEGER NOT NULL,
    "unverifiedCount" INTEGER NOT NULL DEFAULT 0,
    "reconciliationRequired" INTEGER NOT NULL DEFAULT 0,
    "source" "CspAccountabilitySnapshotSource" NOT NULL DEFAULT 'MANUAL',
    "metadata" JSONB,

    CONSTRAINT "CspAccountabilitySnapshot_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspDeescalationRequest" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "inmateId" TEXT NOT NULL,
    "status" "CspDeescalationStatus" NOT NULL DEFAULT 'REQUESTED',
    "lockVersion" INTEGER NOT NULL DEFAULT 0,
    "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "requestedByUserId" INTEGER NOT NULL,
    "assignedTeamLabel" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "administrativeNote" TEXT,
    "createdShiftCode" TEXT,
    "responsibleTeamLabel" TEXT,

    CONSTRAINT "CspDeescalationRequest_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspDeescalationRequestEvent" (
    "id" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "fromStatus" "CspDeescalationStatus",
    "toStatus" "CspDeescalationStatus" NOT NULL,
    "actorUserId" INTEGER NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note" TEXT,

    CONSTRAINT "CspDeescalationRequestEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspShiftHandoff" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "fromShiftCode" TEXT NOT NULL,
    "toShiftCode" TEXT NOT NULL,
    "handoffAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "acknowledgedByUserId" INTEGER,
    "acknowledgedAt" TIMESTAMP(3),
    "note" TEXT,

    CONSTRAINT "CspShiftHandoff_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspShiftHandoffRequest" (
    "id" TEXT NOT NULL,
    "handoffId" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,

    CONSTRAINT "CspShiftHandoffRequest_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspDisplayProfile" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "theme" "CspDisplayTheme" NOT NULL DEFAULT 'DARK',
    "timezone" TEXT NOT NULL,
    "refreshSeconds" INTEGER NOT NULL DEFAULT 30,
    "privacyMode" "CspDisplayPrivacyMode" NOT NULL DEFAULT 'AGGREGATE_ONLY',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CspDisplayProfile_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspDisplaySession" (
    "id" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "lastSyncAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CspDisplaySession_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspOperationsAuditEvent" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "actorUserId" INTEGER NOT NULL,
    "action" TEXT NOT NULL,
    "payload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CspOperationsAuditEvent_pkey" PRIMARY KEY ("id")
);

-- Indexes and constraints
CREATE UNIQUE INDEX "CspOperationsFacility_code_key" ON "CspOperationsFacility"("code");
CREATE UNIQUE INDEX "CspOperationsFacility_scheduleUnitId_key" ON "CspOperationsFacility"("scheduleUnitId");
CREATE INDEX "CspOperationsFacility_scheduleUnitId_idx" ON "CspOperationsFacility"("scheduleUnitId");

CREATE UNIQUE INDEX "CspFacilityMember_facilityId_userId_key" ON "CspFacilityMember"("facilityId", "userId");
CREATE INDEX "CspFacilityMember_facilityId_idx" ON "CspFacilityMember"("facilityId");
CREATE INDEX "CspFacilityMember_userId_idx" ON "CspFacilityMember"("userId");

CREATE UNIQUE INDEX "CspAdministrativeArea_facilityId_code_key" ON "CspAdministrativeArea"("facilityId", "code");
CREATE INDEX "CspAdministrativeArea_facilityId_idx" ON "CspAdministrativeArea"("facilityId");

CREATE UNIQUE INDEX "CspHousingPod_facilityId_code_key" ON "CspHousingPod"("facilityId", "code");
CREATE INDEX "CspHousingPod_facilityId_idx" ON "CspHousingPod"("facilityId");

CREATE UNIQUE INDEX "CspHousingDayroom_podId_code_key" ON "CspHousingDayroom"("podId", "code");
CREATE INDEX "CspHousingDayroom_podId_idx" ON "CspHousingDayroom"("podId");

CREATE UNIQUE INDEX "CspHousingTier_dayroomId_code_key" ON "CspHousingTier"("dayroomId", "code");
CREATE INDEX "CspHousingTier_dayroomId_idx" ON "CspHousingTier"("dayroomId");

CREATE UNIQUE INDEX "CspHousingCell_tierId_code_key" ON "CspHousingCell"("tierId", "code");
CREATE INDEX "CspHousingCell_tierId_idx" ON "CspHousingCell"("tierId");

CREATE UNIQUE INDEX "CspInmate_facilityId_institutionalId_key" ON "CspInmate"("facilityId", "institutionalId");
CREATE INDEX "CspInmate_facilityId_recordStatus_idx" ON "CspInmate"("facilityId", "recordStatus");

CREATE INDEX "CspHousingAssignment_inmateId_startedAt_idx" ON "CspHousingAssignment"("inmateId", "startedAt");
CREATE INDEX "CspHousingAssignment_cellId_idx" ON "CspHousingAssignment"("cellId");

-- One active housing assignment per inmate
CREATE UNIQUE INDEX "CspHousingAssignment_inmateId_active_key" ON "CspHousingAssignment"("inmateId") WHERE "endedAt" IS NULL;

CREATE INDEX "CspInmateTemporaryStatus_inmateId_effectiveAt_idx" ON "CspInmateTemporaryStatus"("inmateId", "effectiveAt");

CREATE INDEX "CspAccountabilitySnapshot_facilityId_capturedAt_idx" ON "CspAccountabilitySnapshot"("facilityId", "capturedAt");

CREATE UNIQUE INDEX "CspDeescalationRequest_facilityId_publicId_key" ON "CspDeescalationRequest"("facilityId", "publicId");
CREATE INDEX "CspDeescalationRequest_facilityId_status_idx" ON "CspDeescalationRequest"("facilityId", "status");
CREATE INDEX "CspDeescalationRequest_facilityId_requestedAt_idx" ON "CspDeescalationRequest"("facilityId", "requestedAt");

CREATE INDEX "CspDeescalationRequestEvent_requestId_occurredAt_idx" ON "CspDeescalationRequestEvent"("requestId", "occurredAt");

CREATE INDEX "CspShiftHandoff_facilityId_handoffAt_idx" ON "CspShiftHandoff"("facilityId", "handoffAt");

CREATE UNIQUE INDEX "CspShiftHandoffRequest_handoffId_requestId_key" ON "CspShiftHandoffRequest"("handoffId", "requestId");
CREATE INDEX "CspShiftHandoffRequest_requestId_idx" ON "CspShiftHandoffRequest"("requestId");

CREATE UNIQUE INDEX "CspDisplayProfile_facilityId_code_key" ON "CspDisplayProfile"("facilityId", "code");
CREATE INDEX "CspDisplayProfile_facilityId_idx" ON "CspDisplayProfile"("facilityId");

CREATE UNIQUE INDEX "CspDisplaySession_tokenHash_key" ON "CspDisplaySession"("tokenHash");
CREATE INDEX "CspDisplaySession_profileId_idx" ON "CspDisplaySession"("profileId");

CREATE INDEX "CspOperationsAuditEvent_facilityId_createdAt_idx" ON "CspOperationsAuditEvent"("facilityId", "createdAt");

-- Foreign keys
ALTER TABLE "CspOperationsFacility" ADD CONSTRAINT "CspOperationsFacility_scheduleUnitId_fkey" FOREIGN KEY ("scheduleUnitId") REFERENCES "CspScheduleUnit"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CspFacilityMember" ADD CONSTRAINT "CspFacilityMember_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspFacilityMember" ADD CONSTRAINT "CspFacilityMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspAdministrativeArea" ADD CONSTRAINT "CspAdministrativeArea_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspHousingPod" ADD CONSTRAINT "CspHousingPod_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspHousingDayroom" ADD CONSTRAINT "CspHousingDayroom_podId_fkey" FOREIGN KEY ("podId") REFERENCES "CspHousingPod"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspHousingTier" ADD CONSTRAINT "CspHousingTier_dayroomId_fkey" FOREIGN KEY ("dayroomId") REFERENCES "CspHousingDayroom"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspHousingCell" ADD CONSTRAINT "CspHousingCell_tierId_fkey" FOREIGN KEY ("tierId") REFERENCES "CspHousingTier"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspInmate" ADD CONSTRAINT "CspInmate_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspHousingAssignment" ADD CONSTRAINT "CspHousingAssignment_inmateId_fkey" FOREIGN KEY ("inmateId") REFERENCES "CspInmate"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspHousingAssignment" ADD CONSTRAINT "CspHousingAssignment_cellId_fkey" FOREIGN KEY ("cellId") REFERENCES "CspHousingCell"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspHousingAssignment" ADD CONSTRAINT "CspHousingAssignment_verifiedByUserId_fkey" FOREIGN KEY ("verifiedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CspInmateTemporaryStatus" ADD CONSTRAINT "CspInmateTemporaryStatus_inmateId_fkey" FOREIGN KEY ("inmateId") REFERENCES "CspInmate"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspAccountabilitySnapshot" ADD CONSTRAINT "CspAccountabilitySnapshot_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspDeescalationRequest" ADD CONSTRAINT "CspDeescalationRequest_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspDeescalationRequest" ADD CONSTRAINT "CspDeescalationRequest_inmateId_fkey" FOREIGN KEY ("inmateId") REFERENCES "CspInmate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspDeescalationRequest" ADD CONSTRAINT "CspDeescalationRequest_requestedByUserId_fkey" FOREIGN KEY ("requestedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspDeescalationRequestEvent" ADD CONSTRAINT "CspDeescalationRequestEvent_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "CspDeescalationRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspDeescalationRequestEvent" ADD CONSTRAINT "CspDeescalationRequestEvent_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspShiftHandoff" ADD CONSTRAINT "CspShiftHandoff_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspShiftHandoff" ADD CONSTRAINT "CspShiftHandoff_acknowledgedByUserId_fkey" FOREIGN KEY ("acknowledgedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CspShiftHandoffRequest" ADD CONSTRAINT "CspShiftHandoffRequest_handoffId_fkey" FOREIGN KEY ("handoffId") REFERENCES "CspShiftHandoff"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspShiftHandoffRequest" ADD CONSTRAINT "CspShiftHandoffRequest_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "CspDeescalationRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspDisplayProfile" ADD CONSTRAINT "CspDisplayProfile_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspDisplaySession" ADD CONSTRAINT "CspDisplaySession_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "CspDisplayProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspOperationsAuditEvent" ADD CONSTRAINT "CspOperationsAuditEvent_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspOperationsAuditEvent" ADD CONSTRAINT "CspOperationsAuditEvent_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;