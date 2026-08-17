import { DefinedOrganizationRole, PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const prisma = new PrismaClient();

const ORG_SLUG = 'audiospectrum';
const DEFINED_APP_CODE = 'DEFINED';

/**
 * Creates (or updates) a user and grants:
 * - DEFINED app access
 * - OWNER or ADMIN on org audiospectrum
 *
 * Usage:
 *   npx ts-node prisma/grant-audiospectrum-admin.ts \
 *     --email=maitesvj1@gmail.com \
 *     --firstName=Maite \
 *     --lastName=Villegas \
 *     --role=ADMIN
 *
 * Optional:
 *   --password='TempPass2026!'   (if omitted and user is new, generates invite to use Forgot password)
 *   --role=OWNER|ADMIN           (default ADMIN)
 */
function parseArgs() {
  const args = process.argv.slice(2);
  const map: Record<string, string> = {};
  for (const arg of args) {
    const m = arg.match(/^--(\w+)=(.+)$/);
    if (m) map[m[1]] = m[2];
  }
  return map;
}

async function main() {
  const args = parseArgs();
  const email = args.email?.trim().toLowerCase();
  const firstName = args.firstName?.trim();
  const lastName = args.lastName?.trim();
  const roleArg = (args.role ?? 'ADMIN').toUpperCase();
  const tempPassword = args.password?.trim();

  if (!email || !firstName || !lastName) {
    console.error(
      'Usage: npx ts-node prisma/grant-audiospectrum-admin.ts --email=... --firstName=... --lastName=... [--role=ADMIN|OWNER] [--password=...]',
    );
    process.exit(1);
  }

  const role =
    roleArg === 'OWNER'
      ? DefinedOrganizationRole.OWNER
      : DefinedOrganizationRole.ADMIN;

  const org = await prisma.definedOrganization.findUnique({
    where: { slug: ORG_SLUG },
  });
  if (!org) {
    console.error(`Organization "${ORG_SLUG}" not found. Run seed:defined-organizations first.`);
    process.exit(1);
  }

  const definedApp = await prisma.app.findUnique({
    where: { code: DEFINED_APP_CODE },
  });
  if (!definedApp) {
    console.error(`App "${DEFINED_APP_CODE}" not found. Run seed:apps first.`);
    process.exit(1);
  }

  let user = await prisma.user.findUnique({ where: { email } });
  let created = false;

  if (!user) {
    const password = tempPassword ?? `AsInvite-${Date.now().toString(36)}!9`;
    user = await prisma.user.create({
      data: {
        email,
        firstName,
        lastName,
        password: hashSync(password, 10),
        emailVerified: true,
        public: false,
      },
    });
    created = true;
    console.log(`👤 Created user: ${email} (${firstName} ${lastName})`);
    if (tempPassword) {
      console.log(`   🔑 Password set from --password argument`);
    } else {
      console.log(`   ℹ️  No --password given. User must use "Forgot password" on /admin/login`);
    }
  } else {
    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true, firstName, lastName },
    });
    console.log(`👤 Updated existing user: ${email}`);
    if (tempPassword) {
      await prisma.user.update({
        where: { id: user.id },
        data: { password: hashSync(tempPassword, 10) },
      });
      console.log(`   🔑 Password updated from --password argument`);
    }
  }

  await prisma.userAppAccess.upsert({
    where: { userId_appId: { userId: user.id, appId: definedApp.id } },
    update: {},
    create: { userId: user.id, appId: definedApp.id },
  });
  console.log(`   ✅ DEFINED app access`);

  await prisma.definedOrganizationMember.upsert({
    where: {
      organizationId_userId: { organizationId: org.id, userId: user.id },
    },
    update: { role },
    create: { organizationId: org.id, userId: user.id, role },
  });
  console.log(`   ✅ ${role} on ${ORG_SLUG} (org id=${org.id})`);

  console.log('\n✅ Done.');
  console.log(`   Login: ${email}`);
  console.log(`   Admin: /admin/login on audiospectrum site`);
  if (created && !tempPassword) {
    console.log(`   Ask them to use Forgot password to set their own password.`);
  }
}

main()
  .catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
