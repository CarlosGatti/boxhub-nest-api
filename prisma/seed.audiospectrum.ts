import { DefinedOrganizationRole, PrismaClient } from '@prisma/client';
import { ensureDefinedOrgUser } from './lib/ensure-defined-org-user';

const prisma = new PrismaClient();

const ORG_SLUG = 'audiospectrum';
const NOTIFICATION_EMAIL = 'info@audiospectrum.com';

const CONTACT_FORM_SCHEMA = {
  fields: [
    { name: 'name', type: 'string', required: true, label: 'Full name' },
    { name: 'email', type: 'email', required: true, label: 'Email' },
    { name: 'phone', type: 'string', required: false, label: 'Phone' },
    { name: 'subject', type: 'string', required: false, label: 'Subject' },
    { name: 'message', type: 'text', required: true, label: 'Message' },
  ],
};

const PRODUCTION_EVENT_FORM_SCHEMA = {
  fields: [
    { name: 'name', type: 'string', required: true, label: 'Name' },
    { name: 'email', type: 'email', required: true, label: 'Email' },
    { name: 'phone', type: 'string', required: true, label: 'Phone' },
    { name: 'company', type: 'string', required: false, label: 'Company' },
    { name: 'event_name', type: 'string', required: false, label: 'Event name' },
    {
      name: 'event_type',
      type: 'string',
      required: false,
      label: 'Event type',
      options: [
        'Concert / Live Music',
        'Corporate / Conference',
        'University / Commencement',
        'Graduation Ceremony',
        'Campus / Student Event',
        'Broadcast / Livestream',
        'Festival',
        'Private / Social',
        'House of Worship',
        'Other',
      ],
    },
    { name: 'start_date', type: 'date', required: true, label: 'Start date' },
    { name: 'end_date', type: 'date', required: true, label: 'End date' },
    { name: 'location', type: 'string', required: true, label: 'Location' },
    {
      name: 'attendance',
      type: 'string',
      required: false,
      label: 'Estimated attendance',
    },
    {
      name: 'setting',
      type: 'string',
      required: false,
      label: 'Setting',
      options: ['Indoor', 'Outdoor', 'Indoor & outdoor'],
    },
    {
      name: 'services',
      type: 'string[]',
      required: false,
      label: 'Services',
      options: [
        'Audio',
        'Lighting',
        'Video',
        'Staging',
        'Rigging',
        'SFX',
        'Backline',
        'Other',
      ],
    },
    {
      name: 'services_other',
      type: 'string',
      required: false,
      label: 'Other services',
    },
    {
      name: 'budget',
      type: 'string',
      required: false,
      label: 'Budget',
      options: [
        'Under $10,000',
        '$10,000 – $25,000',
        '$25,000 – $100,000',
        '$100,000 – $250,000',
        '$250,000+',
      ],
    },
    { name: 'comments', type: 'text', required: true, label: 'Comments' },
  ],
};

const GALLERY_TAG_SEEDS = [
  { slug: 'audio', label: 'Audio' },
  { slug: 'lighting', label: 'Lighting' },
  { slug: 'video', label: 'Video' },
  { slug: 'staging', label: 'Staging' },
  { slug: 'rigging', label: 'Rigging' },
  { slug: 'sfx', label: 'SFX' },
  { slug: 'concert', label: 'Concert' },
  { slug: 'corporate', label: 'Corporate' },
  { slug: 'university', label: 'University' },
  { slug: 'broadcast', label: 'Broadcast' },
  { slug: 'festival', label: 'Festival' },
  { slug: 'warehouse', label: 'Warehouse' },
];

/** Audio Spectrum admin team — created/updated on every seed:audiospectrum run */
const AUDIOSPECTRUM_TEAM = [
  {
    email:
      process.env.AUDIOSPECTRUM_ADMIN_EMAIL?.trim() ||
      'maitesvj1@gmail.com',
    firstName: process.env.AUDIOSPECTRUM_ADMIN_FIRST_NAME?.trim() || 'Maite',
    lastName: process.env.AUDIOSPECTRUM_ADMIN_LAST_NAME?.trim() || 'Villegas',
    role: DefinedOrganizationRole.ADMIN,
    passwordEnv: 'AUDIOSPECTRUM_ADMIN_PASSWORD',
  },
];

async function seedTeam(orgId: number) {
  console.log('\n→ audiospectrum team');
  const seedPassword = process.env.AUDIOSPECTRUM_SEED_PASSWORD?.trim();

  for (const member of AUDIOSPECTRUM_TEAM) {
    const password = process.env[member.passwordEnv]?.trim() || seedPassword;
    await ensureDefinedOrgUser(prisma, {
      organizationId: orgId,
      email: member.email,
      firstName: member.firstName,
      lastName: member.lastName,
      role: member.role,
      password,
      forcePassword: Boolean(process.env[member.passwordEnv]?.trim()),
    });
  }
}

async function main() {
  console.log('🌱 Seeding Audio Spectrum org site data...');

  const org = await prisma.definedOrganization.findUnique({
    where: { slug: ORG_SLUG },
  });

  if (!org) {
    console.error(
      `❌ Organization "${ORG_SLUG}" not found. Run seed:defined-organizations first.`,
    );
    process.exit(1);
  }

  await prisma.definedOrganization.update({
    where: { id: org.id },
    data: {
      timezone: 'America/New_York',
      website: 'https://audiospectrum.com',
    },
  });

  await prisma.definedOrganizationFormDefinition.upsert({
    where: {
      organizationId_key: { organizationId: org.id, key: 'contact' },
    },
    update: {
      label: 'Contact',
      schema: CONTACT_FORM_SCHEMA,
      notificationEmail: NOTIFICATION_EMAIL,
    },
    create: {
      organizationId: org.id,
      key: 'contact',
      label: 'Contact',
      schema: CONTACT_FORM_SCHEMA,
      notificationEmail: NOTIFICATION_EMAIL,
    },
  });
  console.log('   📋 Contact form definition');

  await prisma.definedOrganizationFormDefinition.upsert({
    where: {
      organizationId_key: {
        organizationId: org.id,
        key: 'production_event',
      },
    },
    update: {
      label: 'Production Event Brief',
      schema: PRODUCTION_EVENT_FORM_SCHEMA,
      notificationEmail: NOTIFICATION_EMAIL,
    },
    create: {
      organizationId: org.id,
      key: 'production_event',
      label: 'Production Event Brief',
      schema: PRODUCTION_EVENT_FORM_SCHEMA,
      notificationEmail: NOTIFICATION_EMAIL,
    },
  });
  console.log('   📋 Production event form definition');

  for (const tag of GALLERY_TAG_SEEDS) {
    await prisma.definedOrganizationGalleryTag.upsert({
      where: {
        organizationId_slug: { organizationId: org.id, slug: tag.slug },
      },
      update: { label: tag.label },
      create: {
        organizationId: org.id,
        slug: tag.slug,
        label: tag.label,
      },
    });
  }
  console.log(`   🏷️  Gallery tags (${GALLERY_TAG_SEEDS.length})`);

  await seedTeam(org.id);

  console.log('\n✅ Audio Spectrum org site seed completed');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding Audio Spectrum:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
