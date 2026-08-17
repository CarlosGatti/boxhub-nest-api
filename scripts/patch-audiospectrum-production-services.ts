#!/usr/bin/env node
/**
 * Expand production_event services:
 * - add Backline and Other to the allowed list
 * - add optional services_other for a customer-specified service
 *
 * Does not rewrite existing submissions.
 *
 * Usage (from boxhub-nest-api, with DATABASE_URL):
 *   npx ts-node scripts/patch-audiospectrum-production-services.ts
 */

import { PrismaClient } from '@prisma/client';

const ORG_SLUG = 'audiospectrum';
const FORM_KEY = 'production_event';

const SERVICE_OPTIONS = [
  'Audio',
  'Lighting',
  'Video',
  'Staging',
  'Rigging',
  'SFX',
  'Backline',
  'Other',
];

const SERVICES_OTHER_FIELD = {
  name: 'services_other',
  type: 'string',
  required: false,
  label: 'Other services',
};

type FormField = {
  name?: string;
  type?: string;
  required?: boolean;
  label?: string;
  options?: string[];
};

type FormSchema = {
  fields?: FormField[];
  [key: string]: unknown;
};

async function main() {
  const prisma = new PrismaClient();

  try {
    const org = await prisma.definedOrganization.findUnique({
      where: { slug: ORG_SLUG },
    });
    if (!org) {
      console.error(`Organization "${ORG_SLUG}" not found.`);
      process.exit(1);
    }

    const form = await prisma.definedOrganizationFormDefinition.findUnique({
      where: {
        organizationId_key: { organizationId: org.id, key: FORM_KEY },
      },
    });
    if (!form) {
      console.error(`Form "${FORM_KEY}" not found for ${ORG_SLUG}.`);
      process.exit(1);
    }

    const schema = (form.schema || {}) as FormSchema;
    const fields = Array.isArray(schema.fields) ? [...schema.fields] : [];
    const servicesIndex = fields.findIndex((field) => field.name === 'services');

    if (servicesIndex < 0) {
      console.error('services field not found in production_event schema.');
      process.exit(1);
    }

    fields[servicesIndex] = {
      ...fields[servicesIndex],
      name: 'services',
      type: 'string[]',
      required: false,
      label: fields[servicesIndex].label || 'Services',
      options: SERVICE_OPTIONS,
    };

    const otherIndex = fields.findIndex((field) => field.name === 'services_other');
    if (otherIndex < 0) {
      fields.splice(servicesIndex + 1, 0, SERVICES_OTHER_FIELD);
    } else {
      fields[otherIndex] = {
        ...fields[otherIndex],
        ...SERVICES_OTHER_FIELD,
      };
    }

    await prisma.definedOrganizationFormDefinition.update({
      where: { id: form.id },
      data: { schema: { ...schema, fields } },
    });

    console.log(
      `Updated ${ORG_SLUG}/${FORM_KEY} services: ${SERVICE_OPTIONS.join(', ')} + services_other.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
