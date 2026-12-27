-- Porter management (additive)

ALTER TYPE "CspFacilityRole" ADD VALUE 'PORTER_COORDINATOR';
ALTER TYPE "CspFacilityRole" ADD VALUE 'PORTER_VIEWER';

CREATE TYPE "CspPorterAssignmentStatus" AS ENUM ('ACTIVE', 'WITHDRAWN', 'COMPLETED', 'DISQUALIFIED', 'CANCELLED');
CREATE TYPE "CspPorterAssignmentEventType" AS ENUM ('ASSIGNED', 'VOLUNTARY_WITHDRAWAL', 'ADMINISTRATIVE_DISQUALIFICATION', 'ASSIGNMENT_COMPLETED', 'ASSIGNMENT_CANCELLED', 'REPLACEMENT_RECORDED', 'ADMINISTRATIVE_CORRECTION');
CREATE TYPE "CspPorterCalendarExceptionType" AS ENUM ('HOLIDAY', 'NON_WORKDAY', 'EXTRA_WORKDAY', 'CANCELLED_WORKDAY');

CREATE TABLE "CspPorterPosition" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "description" TEXT,
    "administrativeAreaId" TEXT,
    "maxActiveAssignments" INTEGER NOT NULL DEFAULT 1,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "CspPorterPosition_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspPorterAssignment" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "positionId" TEXT NOT NULL,
    "inmateId" TEXT NOT NULL,
    "status" "CspPorterAssignmentStatus" NOT NULL DEFAULT 'ACTIVE',
    "lockVersion" INTEGER NOT NULL DEFAULT 0,
    "voluntaryParticipationConfirmedAt" TIMESTAMP(3) NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "assignedByUserId" INTEGER NOT NULL,
    "endedByUserId" INTEGER,
    "endReason" TEXT,
    "administrativeNote" TEXT,
    "replacesAssignmentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "CspPorterAssignment_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspPorterAssignmentEvent" (
    "id" TEXT NOT NULL,
    "assignmentId" TEXT NOT NULL,
    "eventType" "CspPorterAssignmentEventType" NOT NULL,
    "previousStatus" "CspPorterAssignmentStatus",
    "newStatus" "CspPorterAssignmentStatus",
    "actorUserId" INTEGER NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reason" TEXT,
    "administrativeNote" TEXT,
    CONSTRAINT "CspPorterAssignmentEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspPorterWorkCalendar" (
    "id" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "timezone" TEXT NOT NULL,
    "configuredWorkdays" JSONB NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "CspPorterWorkCalendar_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CspPorterCalendarException" (
    "id" TEXT NOT NULL,
    "calendarId" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "exceptionType" "CspPorterCalendarExceptionType" NOT NULL,
    "reason" TEXT,
    "createdByUserId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CspPorterCalendarException_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CspPorterPosition_facilityId_code_key" ON "CspPorterPosition"("facilityId", "code");
CREATE INDEX "CspPorterPosition_facilityId_idx" ON "CspPorterPosition"("facilityId");

CREATE INDEX "CspPorterAssignment_facilityId_status_idx" ON "CspPorterAssignment"("facilityId", "status");
CREATE INDEX "CspPorterAssignment_positionId_status_idx" ON "CspPorterAssignment"("positionId", "status");
CREATE INDEX "CspPorterAssignment_inmateId_assignedAt_idx" ON "CspPorterAssignment"("inmateId", "assignedAt");

CREATE UNIQUE INDEX "CspPorterAssignment_inmateId_active_key" ON "CspPorterAssignment"("inmateId") WHERE "status" = 'ACTIVE';

CREATE INDEX "CspPorterAssignmentEvent_assignmentId_occurredAt_idx" ON "CspPorterAssignmentEvent"("assignmentId", "occurredAt");

CREATE INDEX "CspPorterWorkCalendar_facilityId_active_idx" ON "CspPorterWorkCalendar"("facilityId", "active");

CREATE UNIQUE INDEX "CspPorterCalendarException_calendarId_date_key" ON "CspPorterCalendarException"("calendarId", "date");
CREATE INDEX "CspPorterCalendarException_calendarId_idx" ON "CspPorterCalendarException"("calendarId");

ALTER TABLE "CspPorterPosition" ADD CONSTRAINT "CspPorterPosition_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspPorterPosition" ADD CONSTRAINT "CspPorterPosition_administrativeAreaId_fkey" FOREIGN KEY ("administrativeAreaId") REFERENCES "CspAdministrativeArea"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspPorterAssignment" ADD CONSTRAINT "CspPorterAssignment_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspPorterAssignment" ADD CONSTRAINT "CspPorterAssignment_positionId_fkey" FOREIGN KEY ("positionId") REFERENCES "CspPorterPosition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspPorterAssignment" ADD CONSTRAINT "CspPorterAssignment_inmateId_fkey" FOREIGN KEY ("inmateId") REFERENCES "CspInmate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspPorterAssignment" ADD CONSTRAINT "CspPorterAssignment_assignedByUserId_fkey" FOREIGN KEY ("assignedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CspPorterAssignment" ADD CONSTRAINT "CspPorterAssignment_endedByUserId_fkey" FOREIGN KEY ("endedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "CspPorterAssignment" ADD CONSTRAINT "CspPorterAssignment_replacesAssignmentId_fkey" FOREIGN KEY ("replacesAssignmentId") REFERENCES "CspPorterAssignment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "CspPorterAssignmentEvent" ADD CONSTRAINT "CspPorterAssignmentEvent_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "CspPorterAssignment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspPorterAssignmentEvent" ADD CONSTRAINT "CspPorterAssignmentEvent_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "CspPorterWorkCalendar" ADD CONSTRAINT "CspPorterWorkCalendar_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "CspOperationsFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "CspPorterCalendarException" ADD CONSTRAINT "CspPorterCalendarException_calendarId_fkey" FOREIGN KEY ("calendarId") REFERENCES "CspPorterWorkCalendar"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CspPorterCalendarException" ADD CONSTRAINT "CspPorterCalendarException_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;