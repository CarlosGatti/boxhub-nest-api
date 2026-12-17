-- CreateEnum
CREATE TYPE "CspScheduleUnitRole" AS ENUM ('UNIT_ADMIN', 'SCHEDULER', 'VIEWER', 'EMPLOYEE');

CREATE TYPE "CspScheduleRevisionStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

CREATE TYPE "CspAssignmentType" AS ENUM ('REGULAR', 'OVERTIME_PLANNED', 'OVERTIME_ACTUAL', 'TRAINING', 'OTHER');

CREATE TYPE "CspAbsenceType" AS ENUM ('CALL_OFF', 'LEAVE', 'OTHER');

-- CreateTable
CREATE TABLE "CspScheduleUnit" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "timezone" TEXT NOT NULL DEFAULT 'America/Denver',
    "allowAdjacentShifts" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CspScheduleUnit_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleUnit_code_key" ON "CspScheduleUnit"("code");

CREATE TABLE "CspScheduleUnitMember" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "role" "CspScheduleUnitRole" NOT NULL,
    "employeeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CspScheduleUnitMember_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleUnitMember_employeeId_key" ON "CspScheduleUnitMember"("employeeId");
CREATE UNIQUE INDEX "CspScheduleUnitMember_unitId_userId_key" ON "CspScheduleUnitMember"("unitId", "userId");
CREATE INDEX "CspScheduleUnitMember_unitId_idx" ON "CspScheduleUnitMember"("unitId");
CREATE INDEX "CspScheduleUnitMember_userId_idx" ON "CspScheduleUnitMember"("userId");

CREATE TABLE "CspScheduleTeam" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CspScheduleTeam_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleTeam_unitId_code_key" ON "CspScheduleTeam"("unitId", "code");
CREATE INDEX "CspScheduleTeam_unitId_idx" ON "CspScheduleTeam"("unitId");

CREATE TABLE "CspSchedulePost" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,

    CONSTRAINT "CspSchedulePost_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspSchedulePost_unitId_code_key" ON "CspSchedulePost"("unitId", "code");
CREATE INDEX "CspSchedulePost_unitId_idx" ON "CspSchedulePost"("unitId");

CREATE TABLE "CspScheduleShiftTemplate" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "startTimeLocal" TEXT NOT NULL,
    "endTimeLocal" TEXT NOT NULL,
    "crossesMidnight" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CspScheduleShiftTemplate_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleShiftTemplate_unitId_code_key" ON "CspScheduleShiftTemplate"("unitId", "code");
CREATE INDEX "CspScheduleShiftTemplate_unitId_idx" ON "CspScheduleShiftTemplate"("unitId");

CREATE TABLE "CspScheduleCode" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "countsAsWork" BOOLEAN NOT NULL DEFAULT true,
    "needsReview" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "CspScheduleCode_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleCode_unitId_code_key" ON "CspScheduleCode"("unitId", "code");
CREATE INDEX "CspScheduleCode_unitId_idx" ON "CspScheduleCode"("unitId");

CREATE TABLE "CspScheduleRotation" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "teamId" TEXT,
    "label" TEXT NOT NULL,
    "anchorDate" DATE NOT NULL,
    "pattern" JSONB NOT NULL,
    "effectiveFrom" DATE NOT NULL,
    "effectiveTo" DATE,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "CspScheduleRotation_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspScheduleRotation_unitId_effectiveFrom_idx" ON "CspScheduleRotation"("unitId", "effectiveFrom");

CREATE TABLE "CspCoverageRule" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "shiftTemplateId" TEXT NOT NULL,
    "weekday" INTEGER,
    "requiredCount" INTEGER NOT NULL,
    "effectiveFrom" DATE NOT NULL,
    "effectiveTo" DATE,
    "needsReview" BOOLEAN NOT NULL DEFAULT false,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "CspCoverageRule_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspCoverageRule_unitId_postId_shiftTemplateId_idx" ON "CspCoverageRule"("unitId", "postId", "shiftTemplateId");

CREATE TABLE "CspScheduleMonth" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "publishedRevisionId" TEXT,

    CONSTRAINT "CspScheduleMonth_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleMonth_unitId_year_month_key" ON "CspScheduleMonth"("unitId", "year", "month");
CREATE UNIQUE INDEX "CspScheduleMonth_publishedRevisionId_key" ON "CspScheduleMonth"("publishedRevisionId");
CREATE INDEX "CspScheduleMonth_unitId_idx" ON "CspScheduleMonth"("unitId");

CREATE TABLE "CspScheduleRevision" (
    "id" TEXT NOT NULL,
    "scheduleMonthId" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "status" "CspScheduleRevisionStatus" NOT NULL,
    "lockVersion" INTEGER NOT NULL DEFAULT 0,
    "createdByUserId" INTEGER NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "publishReason" TEXT,
    "parentRevisionId" TEXT,
    "correctionNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CspScheduleRevision_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleRevision_scheduleMonthId_version_key" ON "CspScheduleRevision"("scheduleMonthId", "version");
CREATE INDEX "CspScheduleRevision_scheduleMonthId_status_idx" ON "CspScheduleRevision"("scheduleMonthId", "status");

CREATE TABLE "CspScheduleEmployee" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "employeeNumber" TEXT NOT NULL,
    "badgeId" TEXT,
    "positionCode" TEXT,
    "displayName" TEXT NOT NULL,
    "teamId" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CspScheduleEmployee_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleEmployee_unitId_employeeNumber_key" ON "CspScheduleEmployee"("unitId", "employeeNumber");
CREATE INDEX "CspScheduleEmployee_unitId_teamId_idx" ON "CspScheduleEmployee"("unitId", "teamId");

CREATE TABLE "CspScheduleAssignment" (
    "id" TEXT NOT NULL,
    "revisionId" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "operationalDate" DATE NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "postId" TEXT,
    "shiftTemplateId" TEXT NOT NULL,
    "assignmentType" "CspAssignmentType" NOT NULL DEFAULT 'REGULAR',
    "scheduleCode" TEXT,

    CONSTRAINT "CspScheduleAssignment_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspScheduleAssignment_revisionId_operationalDate_idx" ON "CspScheduleAssignment"("revisionId", "operationalDate");
CREATE INDEX "CspScheduleAssignment_revisionId_employeeId_operationalDate_idx" ON "CspScheduleAssignment"("revisionId", "employeeId", "operationalDate");
CREATE INDEX "CspScheduleAssignment_employeeId_startsAt_endsAt_idx" ON "CspScheduleAssignment"("employeeId", "startsAt", "endsAt");

CREATE TABLE "CspScheduleAbsence" (
    "id" TEXT NOT NULL,
    "revisionId" TEXT NOT NULL,
    "assignmentId" TEXT NOT NULL,
    "absenceType" "CspAbsenceType" NOT NULL DEFAULT 'CALL_OFF',
    "note" TEXT,

    CONSTRAINT "CspScheduleAbsence_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspScheduleAbsence_revisionId_idx" ON "CspScheduleAbsence"("revisionId");
CREATE INDEX "CspScheduleAbsence_assignmentId_idx" ON "CspScheduleAbsence"("assignmentId");

CREATE TABLE "CspScheduleReplacement" (
    "id" TEXT NOT NULL,
    "revisionId" TEXT NOT NULL,
    "absenceId" TEXT NOT NULL,
    "originalAssignmentId" TEXT NOT NULL,
    "coverEmployeeId" TEXT NOT NULL,
    "coverAssignmentId" TEXT,
    "note" TEXT,

    CONSTRAINT "CspScheduleReplacement_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspScheduleReplacement_revisionId_idx" ON "CspScheduleReplacement"("revisionId");

CREATE TABLE "CspScheduleAuditEvent" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "revisionId" TEXT,
    "actorUserId" INTEGER NOT NULL,
    "action" TEXT NOT NULL,
    "payload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CspScheduleAuditEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspScheduleAuditEvent_unitId_createdAt_idx" ON "CspScheduleAuditEvent"("unitId", "createdAt");
CREATE INDEX "CspScheduleAuditEvent_revisionId_idx" ON "CspScheduleAuditEvent"("revisionId");

CREATE TABLE "CspScheduleIdempotency" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "revisionId" TEXT,
    "operation" TEXT NOT NULL,
    "result" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CspScheduleIdempotency_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspScheduleIdempotency_unitId_key_key" ON "CspScheduleIdempotency"("unitId", "key");

CREATE TABLE "CspScheduleImportBatch" (
    "id" TEXT NOT NULL,
    "unitId" TEXT NOT NULL,
    "fileSha256" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "report" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "appliedAt" TIMESTAMP(3),

    CONSTRAINT "CspScheduleImportBatch_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CspScheduleImportBatch_unitId_fileSha256_idx" ON "CspScheduleImportBatch"("unitId", "fileSha256");

-- FK
ALTER TABLE "CspScheduleUnitMember" ADD CONSTRAINT "CspScheduleUnitMember_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleUnitMember" ADD CONSTRAINT "CspScheduleUnitMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleUnitMember" ADD CONSTRAINT "CspScheduleUnitMember_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "CspScheduleEmployee"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspScheduleTeam" ADD CONSTRAINT "CspScheduleTeam_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspSchedulePost" ADD CONSTRAINT "CspSchedulePost_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspScheduleShiftTemplate" ADD CONSTRAINT "CspScheduleShiftTemplate_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspScheduleCode" ADD CONSTRAINT "CspScheduleCode_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspScheduleRotation" ADD CONSTRAINT "CspScheduleRotation_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspCoverageRule" ADD CONSTRAINT "CspCoverageRule_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspCoverageRule" ADD CONSTRAINT "CspCoverageRule_postId_fkey" FOREIGN KEY ("postId") REFERENCES "CspSchedulePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspCoverageRule" ADD CONSTRAINT "CspCoverageRule_shiftTemplateId_fkey" FOREIGN KEY ("shiftTemplateId") REFERENCES "CspScheduleShiftTemplate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspScheduleMonth" ADD CONSTRAINT "CspScheduleMonth_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleMonth" ADD CONSTRAINT "CspScheduleMonth_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspScheduleRevision" ADD CONSTRAINT "CspScheduleRevision_scheduleMonthId_fkey" FOREIGN KEY ("scheduleMonthId") REFERENCES "CspScheduleMonth"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleRevision" ADD CONSTRAINT "CspScheduleRevision_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspScheduleRevision" ADD CONSTRAINT "CspScheduleRevision_parentRevisionId_fkey" FOREIGN KEY ("parentRevisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspScheduleEmployee" ADD CONSTRAINT "CspScheduleEmployee_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleEmployee" ADD CONSTRAINT "CspScheduleEmployee_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "CspScheduleTeam"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspScheduleAssignment" ADD CONSTRAINT "CspScheduleAssignment_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleAssignment" ADD CONSTRAINT "CspScheduleAssignment_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "CspScheduleEmployee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspScheduleAssignment" ADD CONSTRAINT "CspScheduleAssignment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "CspSchedulePost"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CspScheduleAssignment" ADD CONSTRAINT "CspScheduleAssignment_shiftTemplateId_fkey" FOREIGN KEY ("shiftTemplateId") REFERENCES "CspScheduleShiftTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "CspScheduleAbsence" ADD CONSTRAINT "CspScheduleAbsence_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleAbsence" ADD CONSTRAINT "CspScheduleAbsence_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "CspScheduleAssignment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspScheduleReplacement" ADD CONSTRAINT "CspScheduleReplacement_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleReplacement" ADD CONSTRAINT "CspScheduleReplacement_absenceId_fkey" FOREIGN KEY ("absenceId") REFERENCES "CspScheduleAbsence"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleReplacement" ADD CONSTRAINT "CspScheduleReplacement_originalAssignmentId_fkey" FOREIGN KEY ("originalAssignmentId") REFERENCES "CspScheduleAssignment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspScheduleReplacement" ADD CONSTRAINT "CspScheduleReplacement_coverEmployeeId_fkey" FOREIGN KEY ("coverEmployeeId") REFERENCES "CspScheduleEmployee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "CspScheduleAuditEvent" ADD CONSTRAINT "CspScheduleAuditEvent_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CspScheduleAuditEvent" ADD CONSTRAINT "CspScheduleAuditEvent_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "CspScheduleIdempotency" ADD CONSTRAINT "CspScheduleIdempotency_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "CspScheduleRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspScheduleImportBatch" ADD CONSTRAINT "CspScheduleImportBatch_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "CspScheduleUnit"("id") ON DELETE CASCADE ON UPDATE CASCADE;