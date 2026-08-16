-- Organization-scoped marketing blog

CREATE TYPE "DefinedOrganizationBlogPostStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

CREATE TABLE "DefinedOrganizationBlogPost" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT,
    "body" TEXT NOT NULL,
    "coverImageUrl" TEXT,
    "authorName" TEXT,
    "status" "DefinedOrganizationBlogPostStatus" NOT NULL DEFAULT 'DRAFT',
    "publishedAt" TIMESTAMP(3),
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "readingTimeMinutes" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdByUserId" INTEGER,

    CONSTRAINT "DefinedOrganizationBlogPost_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DefinedOrganizationBlogPost_organizationId_slug_key" ON "DefinedOrganizationBlogPost"("organizationId", "slug");
CREATE INDEX "DefinedOrganizationBlogPost_organizationId_status_publishedAt_idx" ON "DefinedOrganizationBlogPost"("organizationId", "status", "publishedAt" DESC);
CREATE INDEX "DefinedOrganizationBlogPost_organizationId_createdAt_idx" ON "DefinedOrganizationBlogPost"("organizationId", "createdAt" DESC);

ALTER TABLE "DefinedOrganizationBlogPost" ADD CONSTRAINT "DefinedOrganizationBlogPost_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefinedOrganizationBlogPost" ADD CONSTRAINT "DefinedOrganizationBlogPost_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
