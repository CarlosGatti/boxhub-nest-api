-- AlterTable
ALTER TABLE "DefinedOrganization" ADD COLUMN IF NOT EXISTS "timezone" TEXT;

-- CreateEnum
CREATE TYPE "DefinedOrganizationGalleryPostStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "DefinedOrganizationFormSubmissionStatus" AS ENUM ('NEW', 'READ', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "DefinedOrganizationFormNotificationStatus" AS ENUM ('PENDING', 'SENT', 'FAILED');

-- CreateTable
CREATE TABLE "DefinedOrganizationFormDefinition" (
    "id" SERIAL NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "key" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "schema" JSONB NOT NULL,
    "notificationEmail" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganizationFormDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DefinedOrganizationFormSubmission" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "formKey" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "status" "DefinedOrganizationFormSubmissionStatus" NOT NULL DEFAULT 'NEW',
    "source" TEXT,
    "ipHash" TEXT,
    "userAgent" TEXT,
    "notificationStatus" "DefinedOrganizationFormNotificationStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganizationFormSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DefinedOrganizationGalleryPost" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "caption" TEXT,
    "eventDate" DATE,
    "venue" TEXT,
    "city" TEXT,
    "stateCode" VARCHAR(2),
    "stateName" TEXT,
    "locationLabel" TEXT,
    "status" "DefinedOrganizationGalleryPostStatus" NOT NULL DEFAULT 'DRAFT',
    "publishedAt" TIMESTAMP(3),
    "coverMediaId" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdByUserId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganizationGalleryPost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DefinedOrganizationGalleryMedia" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "galleryPostId" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "kind" TEXT NOT NULL DEFAULT 'image',
    "alt" TEXT,
    "width" INTEGER,
    "height" INTEGER,
    "bytes" INTEGER,
    "mime" TEXT NOT NULL,
    "storageKey" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "thumbUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DefinedOrganizationGalleryMedia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DefinedOrganizationGalleryTag" (
    "id" TEXT NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "label" TEXT NOT NULL,

    CONSTRAINT "DefinedOrganizationGalleryTag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DefinedOrganizationGalleryPostTag" (
    "galleryPostId" TEXT NOT NULL,
    "galleryTagId" TEXT NOT NULL,

    CONSTRAINT "DefinedOrganizationGalleryPostTag_pkey" PRIMARY KEY ("galleryPostId","galleryTagId")
);

-- CreateIndex
CREATE UNIQUE INDEX "DefinedOrganizationFormDefinition_organizationId_key_key" ON "DefinedOrganizationFormDefinition"("organizationId", "key");

-- CreateIndex
CREATE INDEX "DefinedOrganizationFormDefinition_organizationId_idx" ON "DefinedOrganizationFormDefinition"("organizationId");

-- CreateIndex
CREATE INDEX "DefinedOrganizationFormSubmission_organizationId_formKey_createdAt_idx" ON "DefinedOrganizationFormSubmission"("organizationId", "formKey", "createdAt" DESC);

-- CreateIndex
CREATE INDEX "DefinedOrganizationFormSubmission_organizationId_status_idx" ON "DefinedOrganizationFormSubmission"("organizationId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "DefinedOrganizationGalleryPost_coverMediaId_key" ON "DefinedOrganizationGalleryPost"("coverMediaId");

-- CreateIndex
CREATE INDEX "DefinedOrganizationGalleryPost_organizationId_status_publishedAt_idx" ON "DefinedOrganizationGalleryPost"("organizationId", "status", "publishedAt" DESC);

-- CreateIndex
CREATE INDEX "DefinedOrganizationGalleryPost_organizationId_sortOrder_idx" ON "DefinedOrganizationGalleryPost"("organizationId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "DefinedOrganizationGalleryMedia_galleryPostId_position_key" ON "DefinedOrganizationGalleryMedia"("galleryPostId", "position");

-- CreateIndex
CREATE INDEX "DefinedOrganizationGalleryMedia_galleryPostId_position_idx" ON "DefinedOrganizationGalleryMedia"("galleryPostId", "position");

-- CreateIndex
CREATE INDEX "DefinedOrganizationGalleryMedia_organizationId_idx" ON "DefinedOrganizationGalleryMedia"("organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "DefinedOrganizationGalleryTag_organizationId_slug_key" ON "DefinedOrganizationGalleryTag"("organizationId", "slug");

-- CreateIndex
CREATE INDEX "DefinedOrganizationGalleryTag_organizationId_idx" ON "DefinedOrganizationGalleryTag"("organizationId");

-- AddForeignKey
ALTER TABLE "DefinedOrganizationFormDefinition" ADD CONSTRAINT "DefinedOrganizationFormDefinition_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationFormSubmission" ADD CONSTRAINT "DefinedOrganizationFormSubmission_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryPost" ADD CONSTRAINT "DefinedOrganizationGalleryPost_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryPost" ADD CONSTRAINT "DefinedOrganizationGalleryPost_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryPost" ADD CONSTRAINT "DefinedOrganizationGalleryPost_coverMediaId_fkey" FOREIGN KEY ("coverMediaId") REFERENCES "DefinedOrganizationGalleryMedia"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryMedia" ADD CONSTRAINT "DefinedOrganizationGalleryMedia_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryMedia" ADD CONSTRAINT "DefinedOrganizationGalleryMedia_galleryPostId_fkey" FOREIGN KEY ("galleryPostId") REFERENCES "DefinedOrganizationGalleryPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryTag" ADD CONSTRAINT "DefinedOrganizationGalleryTag_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryPostTag" ADD CONSTRAINT "DefinedOrganizationGalleryPostTag_galleryPostId_fkey" FOREIGN KEY ("galleryPostId") REFERENCES "DefinedOrganizationGalleryPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DefinedOrganizationGalleryPostTag" ADD CONSTRAINT "DefinedOrganizationGalleryPostTag_galleryTagId_fkey" FOREIGN KEY ("galleryTagId") REFERENCES "DefinedOrganizationGalleryTag"("id") ON DELETE CASCADE ON UPDATE CASCADE;
