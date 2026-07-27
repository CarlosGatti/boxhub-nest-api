-- CreateTable
CREATE TABLE "DataAuditShare" (
    "id" SERIAL NOT NULL,
    "auditRunId" INTEGER NOT NULL,
    "token" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT 'RE-Quest Data Quality Briefing',
    "recipientName" TEXT,
    "personalMessage" TEXT,
    "inviteCtaLabel" TEXT DEFAULT 'Explore RE-Quest Academy',
    "invitePath" TEXT DEFAULT '/register',
    "reportPayload" JSONB NOT NULL,
    "createdByUserId" INTEGER,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "lastViewedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DataAuditShare_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DataAuditShare_token_key" ON "DataAuditShare"("token");

-- CreateIndex
CREATE INDEX "DataAuditShare_auditRunId_idx" ON "DataAuditShare"("auditRunId");

-- CreateIndex
CREATE INDEX "DataAuditShare_createdAt_idx" ON "DataAuditShare"("createdAt");

-- CreateIndex
CREATE INDEX "DataAuditShare_expiresAt_idx" ON "DataAuditShare"("expiresAt");

-- AddForeignKey
ALTER TABLE "DataAuditShare" ADD CONSTRAINT "DataAuditShare_auditRunId_fkey" FOREIGN KEY ("auditRunId") REFERENCES "DataAuditRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
