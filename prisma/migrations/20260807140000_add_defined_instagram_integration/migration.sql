-- Defined Organization Instagram homepage integration

CREATE TYPE "IntegrationOAuthProvider" AS ENUM ('INSTAGRAM');
CREATE TYPE "SocialMediaType" AS ENUM ('IMAGE', 'VIDEO', 'CAROUSEL');

CREATE TABLE "DefinedIntegrationOAuthState" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "provider" "IntegrationOAuthProvider" NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DefinedIntegrationOAuthState_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DefinedInstagramIntegration" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "instagramUserId" TEXT NOT NULL,
    "username" TEXT,
    "profileUrl" TEXT,
    "accessTokenEncrypted" TEXT NOT NULL,
    "tokenExpiresAt" TIMESTAMP(3),
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "homepageEnabled" BOOLEAN NOT NULL DEFAULT true,
    "homepageLimit" INTEGER NOT NULL DEFAULT 6,
    "lastSyncAt" TIMESTAMP(3),
    "connectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "connectedByUserId" INTEGER,

    CONSTRAINT "DefinedInstagramIntegration_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DefinedInstagramMedia" (
    "id" TEXT NOT NULL,
    "instagramIntegrationId" TEXT NOT NULL,
    "instagramMediaId" TEXT NOT NULL,
    "mediaType" "SocialMediaType" NOT NULL,
    "mediaUrl" TEXT,
    "thumbnailUrl" TEXT,
    "permalink" TEXT,
    "caption" TEXT,
    "instagramCreatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedInstagramMedia_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DefinedIntegrationOAuthState_token_key" ON "DefinedIntegrationOAuthState"("token");
CREATE INDEX "DefinedIntegrationOAuthState_organizationId_idx" ON "DefinedIntegrationOAuthState"("organizationId");
CREATE INDEX "DefinedIntegrationOAuthState_userId_idx" ON "DefinedIntegrationOAuthState"("userId");
CREATE INDEX "DefinedIntegrationOAuthState_expiresAt_idx" ON "DefinedIntegrationOAuthState"("expiresAt");

CREATE UNIQUE INDEX "DefinedInstagramIntegration_organizationId_key" ON "DefinedInstagramIntegration"("organizationId");
CREATE INDEX "DefinedInstagramIntegration_instagramUserId_idx" ON "DefinedInstagramIntegration"("instagramUserId");

CREATE UNIQUE INDEX "DefinedInstagramMedia_instagramIntegrationId_instagramMediaId_key" ON "DefinedInstagramMedia"("instagramIntegrationId", "instagramMediaId");
CREATE INDEX "DefinedInstagramMedia_instagramIntegrationId_instagramCreatedAt_idx" ON "DefinedInstagramMedia"("instagramIntegrationId", "instagramCreatedAt");

ALTER TABLE "DefinedIntegrationOAuthState" ADD CONSTRAINT "DefinedIntegrationOAuthState_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefinedIntegrationOAuthState" ADD CONSTRAINT "DefinedIntegrationOAuthState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "DefinedInstagramIntegration" ADD CONSTRAINT "DefinedInstagramIntegration_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefinedInstagramIntegration" ADD CONSTRAINT "DefinedInstagramIntegration_connectedByUserId_fkey" FOREIGN KEY ("connectedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "DefinedInstagramMedia" ADD CONSTRAINT "DefinedInstagramMedia_instagramIntegrationId_fkey" FOREIGN KEY ("instagramIntegrationId") REFERENCES "DefinedInstagramIntegration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
