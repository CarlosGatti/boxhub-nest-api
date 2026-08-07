import { config as loadEnv } from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Ensure STRIPE_PRICE_* from .env are available when run via npm scripts.
loadEnv();

const prisma = new PrismaClient();

/**
 * Seeds BillingPlan rows per App.code.
 * Set Stripe price IDs via env before running (test mode prices are fine).
 */
async function main() {
  console.log('🌱 Seeding billing plans...');

  const catalog: Array<{
    appCode: string;
    code: string;
    name: string;
    description?: string;
    interval: string;
    amountCents?: number;
    envPriceKey: string;
    sortOrder: number;
  }> = [
    {
      appCode: 'ACADEMY',
      code: 'pro_monthly',
      name: 'RE-Quest Academy Pro — Monthly',
      description: 'Full access to premium Academy programs and career tools.',
      interval: 'month',
      amountCents: 2900,
      envPriceKey: 'STRIPE_PRICE_ACADEMY_PRO_MONTHLY',
      sortOrder: 1,
    },
    {
      appCode: 'ACADEMY',
      code: 'pro_yearly',
      name: 'RE-Quest Academy Pro — Yearly',
      description: 'Annual plan (best value).',
      interval: 'year',
      amountCents: 29000,
      envPriceKey: 'STRIPE_PRICE_ACADEMY_PRO_YEARLY',
      sortOrder: 2,
    },
    {
      appCode: 'BUCKET',
      code: 'pro_monthly',
      name: 'Bucket List Pro — Monthly',
      interval: 'month',
      amountCents: 900,
      envPriceKey: 'STRIPE_PRICE_BUCKET_PRO_MONTHLY',
      sortOrder: 1,
    },
    {
      appCode: 'QRACK',
      code: 'pro_semiannual',
      name: 'QRACK Pro — 6 months',
      description:
        'Launch promo: full Pro access for 6 months — unlimited storages, containers, items, and team members.',
      interval: '6month',
      amountCents: 2000,
      envPriceKey: 'STRIPE_PRICE_QRACK_PRO_SEMIANNUAL',
      sortOrder: 1,
    },
  ];

  const catalogCodesByApp = new Map<string, Set<string>>();

  for (const item of catalog) {
    const app = await prisma.app.findUnique({
      where: { code: item.appCode },
    });
    if (!app) {
      console.warn(`⚠️  App ${item.appCode} not found — run seed:apps first`);
      continue;
    }

    if (!catalogCodesByApp.has(item.appCode)) {
      catalogCodesByApp.set(item.appCode, new Set());
    }
    catalogCodesByApp.get(item.appCode)!.add(item.code);

    const stripePriceId = process.env[item.envPriceKey]?.trim() || null;

    await prisma.billingPlan.upsert({
      where: {
        appId_code: { appId: app.id, code: item.code },
      },
      update: {
        name: item.name,
        description: item.description ?? null,
        interval: item.interval,
        amountCents: item.amountCents ?? null,
        stripePriceId,
        active: Boolean(stripePriceId),
        sortOrder: item.sortOrder,
      },
      create: {
        appId: app.id,
        code: item.code,
        name: item.name,
        description: item.description ?? null,
        interval: item.interval,
        amountCents: item.amountCents ?? null,
        stripePriceId,
        active: Boolean(stripePriceId),
        sortOrder: item.sortOrder,
      },
    });

    console.log(
      `  ✓ ${item.appCode}/${item.code}${stripePriceId ? '' : ' (inactive — no Stripe price env)'}`,
    );
  }

  for (const [appCode, codes] of catalogCodesByApp) {
    const app = await prisma.app.findUnique({ where: { code: appCode } });
    if (!app) continue;

    const deactivated = await prisma.billingPlan.updateMany({
      where: {
        appId: app.id,
        code: { notIn: [...codes] },
        active: true,
      },
      data: { active: false },
    });

    if (deactivated.count > 0) {
      console.log(`  ↳ Deactivated ${deactivated.count} old ${appCode} plan(s)`);
    }
  }

  console.log('✅ Billing plans seeded');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
