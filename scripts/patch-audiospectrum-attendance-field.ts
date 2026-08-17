#!/usr/bin/env node
/**
 * Align production_event attendance with the public quote form:
 * free-text / numeric input instead of range options.
 *
 * Does not rewrite submissions. Old range values stay as stored strings.
 *
 * Usage (from boxhub-nest-api, with DATABASE_URL):
 *   npx ts-node scripts/patch-audiospectrum-attendance-field.ts
 */

import { PrismaClient } from '@prisma/client';

const ORG_SLUG = 'audiospectrum';
const FORM_KEY = 'production_event';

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
    const fields = Array.isArray(schema.fields) ? schema.fields : [];
    const attendance = fields.find((field) => field.name === 'attendance');

    if (!attendance) {
      console.error('attendance field not found in production_event schema.');
      process.exit(1);
    }

    const { options: _removed, ...rest } = attendance;
    const nextAttendance: FormField = {
      ...rest,
      name: 'attendance',
      type: 'string',
      required: false,
      label: 'Estimated attendance',
    };

    const nextSchema: FormSchema = {
      ...schema,
      fields: fields.map((field) =>
        field.name === 'attendance' ? nextAttendance : field,
      ),
    };

    await prisma.definedOrganizationFormDefinition.update({
      where: { id: form.id },
      data: { schema: nextSchema },
    });

    console.log(
      `Updated ${ORG_SLUG}/${FORM_KEY} attendance: removed range options, label="Estimated attendance".`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
