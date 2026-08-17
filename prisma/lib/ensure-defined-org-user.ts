import { DefinedOrganizationRole, PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const DEFINED_APP_CODE = 'DEFINED';

export type EnsureDefinedOrgUserInput = {
  organizationId: number;
  email: string;
  firstName: string;
  lastName: string;
  role: DefinedOrganizationRole;
  /** Applied only when creating a new user, or when forcePassword is true */
  password?: string;
  forcePassword?: boolean;
};

export async function ensureDefinedOrgUser(
  prisma: PrismaClient,
  input: EnsureDefinedOrgUserInput,
): Promise<'created' | 'updated' | 'skipped'> {
  const email = input.email.trim().toLowerCase();
  const definedApp = await prisma.app.findUnique({
    where: { code: DEFINED_APP_CODE },
  });
  if (!definedApp) {
    throw new Error(`App "${DEFINED_APP_CODE}" not found — run seed:apps first`);
  }

  let user = await prisma.user.findUnique({ where: { email } });
  let action: 'created' | 'updated' | 'skipped' = 'skipped';

  if (!user) {
    if (!input.password) {
      console.log(
        `   ⚠️ User ${email} not found and no password provided — skipping create`,
      );
      return 'skipped';
    }
    user = await prisma.user.create({
      data: {
        email,
        firstName: input.firstName,
        lastName: input.lastName,
        password: hashSync(input.password, 10),
        emailVerified: true,
        public: false,
      },
    });
    action = 'created';
    console.log(`   👤 Created user ${email} (${input.firstName} ${input.lastName})`);
  } else {
    const data: {
      firstName: string;
      lastName: string;
      emailVerified: boolean;
      password?: string;
    } = {
      firstName: input.firstName,
      lastName: input.lastName,
      emailVerified: true,
    };
    if (input.password && input.forcePassword) {
      data.password = hashSync(input.password, 10);
    }
    await prisma.user.update({ where: { id: user.id }, data });
    action = 'updated';
    console.log(`   👤 Updated user ${email}`);
  }

  await prisma.userAppAccess.upsert({
    where: { userId_appId: { userId: user.id, appId: definedApp.id } },
    update: {},
    create: { userId: user.id, appId: definedApp.id },
  });

  await prisma.definedOrganizationMember.upsert({
    where: {
      organizationId_userId: {
        organizationId: input.organizationId,
        userId: user.id,
      },
    },
    update: { role: input.role },
    create: {
      organizationId: input.organizationId,
      userId: user.id,
      role: input.role,
    },
  });

  console.log(`   ✅ ${input.role} on audiospectrum for ${email}`);
  return action;
}
