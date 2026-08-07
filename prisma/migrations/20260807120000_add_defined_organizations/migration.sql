-- Defined multi-tenant: organizations (operators) + organizationId on clients

CREATE TYPE "DefinedOrganizationRole" AS ENUM ('OWNER', 'ADMIN', 'MEMBER');

CREATE TABLE "DefinedOrganization" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "legalName" TEXT,
    "website" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganization_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DefinedOrganizationMember" (
    "id" SERIAL NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "role" "DefinedOrganizationRole" NOT NULL DEFAULT 'MEMBER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DefinedOrganizationMember_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DefinedOrganization_slug_key" ON "DefinedOrganization"("slug");
CREATE INDEX "DefinedOrganization_name_idx" ON "DefinedOrganization"("name");
CREATE INDEX "DefinedOrganization_active_idx" ON "DefinedOrganization"("active");

CREATE UNIQUE INDEX "DefinedOrganizationMember_organizationId_userId_key" ON "DefinedOrganizationMember"("organizationId", "userId");
CREATE INDEX "DefinedOrganizationMember_userId_idx" ON "DefinedOrganizationMember"("userId");
CREATE INDEX "DefinedOrganizationMember_organizationId_idx" ON "DefinedOrganizationMember"("organizationId");

ALTER TABLE "DefinedOrganizationMember" ADD CONSTRAINT "DefinedOrganizationMember_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefinedOrganizationMember" ADD CONSTRAINT "DefinedOrganizationMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Default tenant for existing Defined Lab data
INSERT INTO "DefinedOrganization" ("name", "slug", "legalName", "active", "updatedAt")
VALUES ('Defined Lab', 'defined-lab', 'Defined Lab LLC', true, CURRENT_TIMESTAMP);

ALTER TABLE "DefinedClient" ADD COLUMN "organizationId" INTEGER;

UPDATE "DefinedClient" SET "organizationId" = (SELECT "id" FROM "DefinedOrganization" WHERE "slug" = 'defined-lab' LIMIT 1);

ALTER TABLE "DefinedClient" ALTER COLUMN "organizationId" SET NOT NULL;

CREATE INDEX "DefinedClient_organizationId_idx" ON "DefinedClient"("organizationId");

ALTER TABLE "DefinedClient" ADD CONSTRAINT "DefinedClient_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "DefinedOrganization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
