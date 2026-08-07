-- Replace OAuth Instagram integration with manual homepage feed curation

DROP TABLE IF EXISTS "DefinedInstagramMedia";
DROP TABLE IF EXISTS "DefinedInstagramIntegration";
DROP TABLE IF EXISTS "DefinedIntegrationOAuthState";
DROP TYPE IF EXISTS "IntegrationOAuthProvider";

CREATE TABLE "DefinedOrganizationInstagramFeed" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "homepageEnabled" BOOLEAN NOT NULL DEFAULT false,
    "homepageLimit" INTEGER NOT NULL DEFAULT 6,
    "username" TEXT,
    "profileUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganizationInstagramFeed_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DefinedOrganizationInstagramItem" (
    "id" TEXT NOT NULL,
    "feedId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "mediaType" "SocialMediaType" NOT NULL DEFAULT 'IMAGE',
    "mediaUrl" TEXT NOT NULL,
    "thumbnailUrl" TEXT,
    "permalink" TEXT,
    "caption" TEXT,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganizationInstagramItem_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DefinedOrganizationInstagramFeed_organizationId_key" ON "DefinedOrganizationInstagramFeed"("organizationId");
CREATE INDEX "DefinedOrganizationInstagramFeed_organizationId_idx" ON "DefinedOrganizationInstagramFeed"("organizationId");
CREATE INDEX "DefinedOrganizationInstagramItem_feedId_sortOrder_idx" ON "DefinedOrganizationInstagramItem"("feedId", "sortOrder");

ALTER TABLE "DefinedOrganizationInstagramFeed" ADD CONSTRAINT "DefinedOrganizationInstagramFeed_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefinedOrganizationInstagramItem" ADD CONSTRAINT "DefinedOrganizationInstagramItem_feedId_fkey" FOREIGN KEY ("feedId") REFERENCES "DefinedOrganizationInstagramFeed"("id") ON DELETE CASCADE ON UPDATE CASCADE;
