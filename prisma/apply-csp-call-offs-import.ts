/**
 * Apply Call-Offs workbook snapshot → CspScheduleAbsence on the published month revision.
 * Fixture is gitignored; generate locally, copy to VPS, run `npm run seed:csp-prod:call-offs`.
 */
import {
  CspAbsenceType,
  CspScheduleRevisionStatus,
  PrismaClient,
} from '@prisma/client';
import { config as loadEnv } from 'dotenv';

loadEnv();
import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import { operationalDateFromParts } from '../src/apps/csp-schedule/utils/csp-time.util';

const prisma = new PrismaClient();
const UNIT_CODE = process.env.CSP_UNIT_CODE?.trim() || 'csp-demo';
const FIXTURE = process.env.CSP_CALL_OFFS_FIXTURE?.trim()
  ? resolve(process.env.CSP_CALL_OFFS_FIXTURE)
  : join(__dirname, 'fixtures', 'csp-call-offs-december-2026-excel-snapshot.json');

type CallOffEntry = {
  day: number;
  calendarDate: string;
  displayName: string;
  badgeId: string | null;
  employeeNumber: string | null;
  areaLabel: string | null;
  scheduleCode: string | null;
  daysOffPattern: string | null;
};

type Snapshot = {
  year: number;
  month: number;
  entries: CallOffEntry[];
};

function loadSnapshot(): Snapshot {
  if (!existsSync(FIXTURE)) {
    throw new Error(`Missing ${FIXTURE} — run: npm run seed:csp-call-offs:export`);
  }
  return JSON.parse(readFileSync(FIXTURE, 'utf-8')) as Snapshot;
}

function absenceTypeFor(code: string | null): CspAbsenceType {
  const c = (code ?? '').toUpperCase();
  if (c.includes('FML') || c === 'LEAVE') {
    return CspAbsenceType.LEAVE;
  }
  return CspAbsenceType.CALL_OFF;
}

function noteFor(entry: CallOffEntry): string | undefined {
  const parts: string[] = [];
  if (entry.daysOffPattern?.trim()) {
    parts.push(`d/o:${entry.daysOffPattern.trim()}`);
  }
  if (entry.areaLabel?.trim()) {
    parts.push(`area:${entry.areaLabel.trim()}`);
  }
  return parts.length > 0 ? parts.join(' ') : undefined;
}

async function main() {
  const snapshot = loadSnapshot();
  const unit = await prisma.cspScheduleUnit.findUnique({ where: { code: UNIT_CODE } });
  if (!unit) {
    throw new Error(`Unit ${UNIT_CODE} not found — run seed:csp-schedule`);
  }

  const month = await prisma.cspScheduleMonth.findUnique({
    where: {
      unitId_year_month: {
        unitId: unit.id,
        year: snapshot.year,
        month: snapshot.month,
      },
    },
  });
  if (!month?.publishedRevisionId) {
    throw new Error('Published revision required — run seed:csp-schedule first');
  }

  const revisionId = month.publishedRevisionId;
  const rev = await prisma.cspScheduleRevision.findUnique({
    where: { id: revisionId },
  });
  if (!rev || rev.status !== CspScheduleRevisionStatus.PUBLISHED) {
    throw new Error('Expected published revision');
  }

  const employees = await prisma.cspScheduleEmployee.findMany({
    where: { unitId: unit.id },
  });
  const byNumber = new Map(employees.map((e) => [e.employeeNumber, e]));
  const byBadge = new Map(
    employees.filter((e) => e.badgeId).map((e) => [e.badgeId!, e]),
  );

  const assignments = await prisma.cspScheduleAssignment.findMany({
    where: { revisionId },
    select: {
      id: true,
      employeeId: true,
      operationalDate: true,
      scheduleCode: true,
    },
  });
  const byEmpDay = new Map<string, typeof assignments>();
  for (const a of assignments) {
    const dayKey = a.operationalDate.toISOString().slice(0, 10);
    const key = `${a.employeeId}|${dayKey}`;
    const list = byEmpDay.get(key) ?? [];
    list.push(a);
    byEmpDay.set(key, list);
  }

  const existingAbsence = await prisma.cspScheduleAbsence.findMany({
    where: { revisionId },
    select: { assignmentId: true },
  });
  const absentAssignmentIds = new Set(existingAbsence.map((a) => a.assignmentId));

  let created = 0;
  let skippedNoEmployee = 0;
  let skippedNoAssignment = 0;
  let skippedDuplicate = 0;

  for (const entry of snapshot.entries) {
    const lookup =
      (entry.employeeNumber && byNumber.get(entry.employeeNumber)) ||
      (entry.badgeId && byBadge.get(entry.badgeId)) ||
      (entry.badgeId && byNumber.get(entry.badgeId));
    if (!lookup) {
      skippedNoEmployee++;
      continue;
    }

    const op = operationalDateFromParts(
      snapshot.year,
      snapshot.month,
      entry.day,
      unit.timezone,
    );
    const dayKey = op.toISOString().slice(0, 10);
    const candidates = byEmpDay.get(`${lookup.id}|${dayKey}`) ?? [];
    if (candidates.length === 0) {
      skippedNoAssignment++;
      continue;
    }

    const code = entry.scheduleCode?.trim().toUpperCase();
    let assignment =
      candidates.find((c) => c.scheduleCode?.toUpperCase() === code) ?? candidates[0];

    if (absentAssignmentIds.has(assignment.id)) {
      skippedDuplicate++;
      continue;
    }

    await prisma.cspScheduleAbsence.create({
      data: {
        revisionId,
        assignmentId: assignment.id,
        absenceType: absenceTypeFor(entry.scheduleCode),
        note: noteFor(entry),
      },
    });
    absentAssignmentIds.add(assignment.id);
    created++;
  }

  console.log(`✅ Call-offs import on revision ${revisionId}`);
  console.log(`   Created absences: ${created}`);
  console.log(`   Skipped (no employee match): ${skippedNoEmployee}`);
  console.log(`   Skipped (no assignment that day): ${skippedNoAssignment}`);
  console.log(`   Skipped (duplicate): ${skippedDuplicate}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());