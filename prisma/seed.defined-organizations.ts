import { DefinedOrganizationRole, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type OrgSeed = {
  name: string;
  slug: string;
  legalName?: string;
  website?: string;
  timezone?: string;
  ownerEmailEnv: string;
  fallbackOwnerEmail?: string;
};

const ORGANIZATIONS: OrgSeed[] = [
  {
    name: 'Defined Lab',
    slug: 'defined-lab',
    legalName: 'Defined Lab LLC',
    website: 'https://defined-lab.com',
    ownerEmailEnv: 'DEV_SEED_EMAIL',
    fallbackOwnerEmail: 'eduardo.gf@hotmail.com',
  },
  {
    name: 'Juliana Campos',
    slug: 'jucampos',
    legalName: 'Juliana Campos',
    website: 'https://jucampos.vercel.app',
    ownerEmailEnv: 'JUCAMPOS_OWNER_EMAIL',
    fallbackOwnerEmail: 'hello@jucampos.com',
  },
  {
    name: 'Audio Spectrum Inc.',
    slug: 'audiospectrum',
    legalName: 'Audio Spectrum Inc.',
    website: 'https://audiospectrum.com',
    timezone: 'America/New_York',
    ownerEmailEnv: 'AUDIOSPECTRUM_OWNER_EMAIL',
    fallbackOwnerEmail: 'eduardo.gf@hotmail.com',
  },
];

async function grantRole(
  organizationId: number,
  userId: number,
  role: DefinedOrganizationRole,
  email: string,
) {
  await prisma.definedOrganizationMember.upsert({
    where: {
      organizationId_userId: {
        organizationId,
        userId,
      },
    },
    update: { role },
    create: {
      organizationId,
      userId,
      role,
    },
  });
  console.log(`   👤 Granted ${role} to ${email}`);
}

async function seedOrganization(config: OrgSeed) {
  const org = await prisma.definedOrganization.upsert({
    where: { slug: config.slug },
    update: {
      name: config.name,
      legalName: config.legalName ?? null,
      website: config.website ?? null,
      timezone: config.timezone ?? null,
      active: true,
    },
    create: {
      name: config.name,
      slug: config.slug,
      legalName: config.legalName ?? null,
      website: config.website ?? null,
      timezone: config.timezone ?? null,
      active: true,
    },
  });

  console.log(`   🏢 Organization: ${org.name} (id=${org.id}, slug=${org.slug})`);

  const ownerEmail =
    process.env[config.ownerEmailEnv]?.trim() ||
    config.fallbackOwnerEmail ||
    '';

  if (!ownerEmail) {
    console.log(
      `   ⚠️ No owner email for ${config.slug} — set ${config.ownerEmailEnv}`,
    );
    return org;
  }

  const ownerUser = await prisma.user.findUnique({
    where: { email: ownerEmail },
  });

  if (ownerUser) {
    await grantRole(org.id, ownerUser.id, DefinedOrganizationRole.OWNER, ownerEmail);
  } else {
    console.log(
      `   ⚠️ User ${ownerEmail} not found — create account first, then re-run seed`,
    );
  }

  const clientCount = await prisma.definedClient.count({
    where: { organizationId: org.id },
  });
  console.log(`   📋 Clients in org: ${clientCount}`);

  return org;
}

/**
 * Ensures operator organizations exist and grants OWNER to configured users.
 * Safe to run after migration backfill or on fresh DB.
 *
 * Env:
 *   DEV_SEED_EMAIL          — OWNER of Defined Lab (default: eduardo.gf@hotmail.com)
 *   JUCAMPOS_OWNER_EMAIL    — OWNER of Juliana Campos org (default: hello@jucampos.com)
 *   AUDIOSPECTRUM_OWNER_EMAIL — OWNER of Audio Spectrum (default: eduardo.gf@hotmail.com)
 *   See seed:audiospectrum for ADMIN team (Maite, etc.)
 */
async function main() {
  console.log('🌱 Seeding Defined organizations...');

  for (const config of ORGANIZATIONS) {
    console.log(`\n→ ${config.slug}`);
    await seedOrganization(config);
  }

  console.log('\n✅ Defined organizations seed completed');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding Defined organizations:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
