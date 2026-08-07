import { DefinedOrganizationRole, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEFAULT_ORG = {
  name: 'Defined Lab',
  slug: 'defined-lab',
  legalName: 'Defined Lab LLC',
};

/**
 * Ensures default Defined Lab organization exists and grants OWNER to dev user.
 * Safe to run after migration backfill or on fresh DB.
 */
async function main() {
  console.log('🌱 Seeding Defined organizations...');

  const org = await prisma.definedOrganization.upsert({
    where: { slug: DEFAULT_ORG.slug },
    update: {
      name: DEFAULT_ORG.name,
      legalName: DEFAULT_ORG.legalName,
      active: true,
    },
    create: {
      name: DEFAULT_ORG.name,
      slug: DEFAULT_ORG.slug,
      legalName: DEFAULT_ORG.legalName,
      active: true,
    },
  });

  console.log(`   🏢 Organization: ${org.name} (id=${org.id})`);

  const devEmail = process.env.DEV_SEED_EMAIL || 'eduardo.gf@hotmail.com';
  const devUser = await prisma.user.findUnique({ where: { email: devEmail } });
  if (devUser) {
    await prisma.definedOrganizationMember.upsert({
      where: {
        organizationId_userId: {
          organizationId: org.id,
          userId: devUser.id,
        },
      },
      update: { role: DefinedOrganizationRole.OWNER },
      create: {
        organizationId: org.id,
        userId: devUser.id,
        role: DefinedOrganizationRole.OWNER,
      },
    });
    console.log(`   👤 Granted OWNER to ${devUser.email}`);
  } else {
    console.log(`   ⚠️ Dev user ${devEmail} not found — skip membership seed`);
  }

  const clientCount = await prisma.definedClient.count({
    where: { organizationId: org.id },
  });
  console.log(`   📋 Clients in org: ${clientCount}`);

  console.log('✅ Defined organizations seed completed');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding Defined organizations:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
