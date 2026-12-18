import {
  CspScheduleRevisionStatus,
  CspScheduleUnitRole,
  Prisma,
  PrismaClient,
} from '@prisma/client';
import { config as loadEnv } from 'dotenv';

loadEnv();
import { hashSync } from 'bcryptjs';
import { execSync } from 'child_process';
import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import {
  operationalDateFromParts,
  shiftBoundsUtc,
} from '../src/apps/csp-schedule/utils/csp-time.util';

const prisma = new PrismaClient();
const TZ = 'America/Denver';
const UNIT_CODE = process.env.CSP_UNIT_CODE?.trim() || 'csp-demo';
const YEAR = 2026;
const MONTH = 12;

const SNAPSHOT_PATH = process.env.CSP_SCHEDULE_SNAPSHOT?.trim()
  ? resolve(process.env.CSP_SCHEDULE_SNAPSHOT)
  : join(__dirname, 'fixtures', 'csp-december-2026-excel-snapshot.json');

function assertDestructiveMonthResetAllowed(): void {
  if (process.env.CSP_SEED_ALLOW_DESTRUCTIVE === '1') {
    return;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'Refusing to wipe December schedule in NODE_ENV=production. ' +
        'Backup the DB, then run with CSP_SEED_ALLOW_DESTRUCTIVE=1 (see npm run seed:csp-prod:schedule).',
    );
  }
}

type Snapshot = {
  year: number;
  month: number;
  employees: Array<{
    employeeNumber: string;
    displayName: string;
    teamCode: string;
    badgeId?: string | null;
    positionCode?: string | null;
    defaultPostLabel?: string | null;
  }>;
  assignmentCells: Array<{
    employeeNumber: string;
    day: number;
    scheduleCode: string;
    shiftCode: string;
    teamCode: string;
  }>;
};

const TEAMS = [
  { code: 'sups', label: 'Supervisors' },
  { code: 'first-sec', label: '1st Security' },
  { code: 'second-sec', label: '2nd Security' },
  { code: 'a-pod', label: 'A Pod' },
  { code: 'b-pod', label: 'B Pod' },
  { code: 'c-pod', label: 'C Pod' },
  { code: 'd-pod', label: 'D Pod' },
  { code: 'e-pod', label: 'E Pod' },
  { code: 'f-pod', label: 'F Pod' },
  { code: 'third', label: '3rd Shift' },
  { code: 'escorts', label: 'Escorts' },
  { code: 'rec', label: 'Recruitment' },
  { code: 'property', label: 'Property' },
  { code: 'basic-training', label: 'Basic Training' },
];

const SHIFTS = [
  { code: '1st', label: '1st Shift', start: '06:00', end: '14:00', crosses: false },
  { code: '2nd', label: '2nd Shift', start: '14:00', end: '22:00', crosses: false },
  { code: '3rd', label: '3rd Shift', start: '22:00', end: '06:00', crosses: true },
];

const TEAM_POST_FALLBACK: Record<string, string> = {
  sups: 'Supervisors',
  'first-sec': '1ST SHIFT SECURITY',
  'second-sec': '2ND SHIFT SECURITY',
  third: '3RD SHIFT SECURITY',
  escorts: 'Escorts 1st Shift',
  rec: 'RECREATION',
  property: 'Property & Tool Control',
};

function postCodeFromLabel(label: string): string {
  const code = label
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return code.slice(0, 60) || 'UNASSIGNED';
}

function loadSnapshot(): Snapshot {
  if (!existsSync(SNAPSHOT_PATH)) {
    const script = join(__dirname, '..', 'scripts', 'export-csp-december-seed-fixture.py');
    const venvPy = join(__dirname, '..', '.venv-xlsx', 'bin', 'python');
    const py = existsSync(venvPy) ? venvPy : 'python3';
    console.log('   📂 Snapshot missing — exporting from workbook...');
    try {
      execSync(`"${py}" "${script}"`, { stdio: 'inherit', cwd: join(__dirname, '..') });
    } catch {
      throw new Error(
        `Run: npm run seed:csp-schedule:export (requires reference/schedule.xlsx)`,
      );
    }
  }
  return JSON.parse(readFileSync(SNAPSHOT_PATH, 'utf-8')) as Snapshot;
}

function defaultPostLabelFor(
  employees: Snapshot['employees'],
  employeeNumber: string,
  teamCode: string,
): string {
  const emp = employees.find((e) => e.employeeNumber === employeeNumber);
  const fromRow = emp?.defaultPostLabel?.trim();
  if (fromRow) return fromRow;
  if (teamCode.includes('pod')) {
    const pod = teamCode.charAt(0).toUpperCase();
    return `${pod}-Pod 1st Shift`;
  }
  return TEAM_POST_FALLBACK[teamCode] ?? 'Unassigned';
}

async function main() {
  console.log('🌱 CSP Schedule seed (December 2026 workbook snapshot)...');
  const snapshot = loadSnapshot();

  const app = await prisma.app.upsert({
    where: { code: 'CSP_SCHEDULE' },
    update: { name: 'CSP Schedule', description: 'Unit-scoped workforce scheduling' },
    create: {
      code: 'CSP_SCHEDULE',
      name: 'CSP Schedule',
      description: 'Unit-scoped workforce scheduling',
    },
  });

  const schedulerEmail =
    process.env.CSP_SCHEDULER_EMAIL?.trim() || 'csp.scheduler@example.com';
  const employeeEmail =
    process.env.CSP_EMPLOYEE_EMAIL?.trim() || 'csp.employee@example.com';
  const password = process.env.CSP_SEED_PASSWORD?.trim() || 'CspDemo2026!';
  const linkEmpNumber =
    process.env.CSP_LINK_EMPLOYEE_NUMBER?.trim() || '24024';

  const passwordHash = hashSync(password, 10);

  const schedulerUser = await prisma.user.upsert({
    where: { email: schedulerEmail },
    update: {
      password: passwordHash,
      emailVerified: true,
    },
    create: {
      email: schedulerEmail,
      firstName: 'Schedule',
      lastName: 'Admin',
      password: passwordHash,
      emailVerified: true,
    },
  });

  const employeeUser = await prisma.user.upsert({
    where: { email: employeeEmail },
    update: {
      password: passwordHash,
      emailVerified: true,
    },
    create: {
      email: employeeEmail,
      firstName: 'Line',
      lastName: 'Employee',
      password: passwordHash,
      emailVerified: true,
    },
  });

  for (const userId of [schedulerUser.id, employeeUser.id]) {
    await prisma.userAppAccess.upsert({
      where: { userId_appId: { userId, appId: app.id } },
      update: {},
      create: { userId, appId: app.id },
    });
  }

  const unit = await prisma.cspScheduleUnit.upsert({
    where: { code: UNIT_CODE },
    update: { name: 'CSP (December 2026 snapshot)', timezone: TZ },
    create: { code: UNIT_CODE, name: 'CSP (December 2026 snapshot)', timezone: TZ },
  });

  const teamIds = new Map<string, string>();
  for (const [i, t] of TEAMS.entries()) {
    const row = await prisma.cspScheduleTeam.upsert({
      where: { unitId_code: { unitId: unit.id, code: t.code } },
      update: { label: t.label, sortOrder: i },
      create: { unitId: unit.id, ...t, sortOrder: i },
    });
    teamIds.set(t.code, row.id);
  }

  const shiftMeta = new Map<string, { id: string; start: string; end: string; crosses: boolean }>();
  for (const [i, s] of SHIFTS.entries()) {
    const row = await prisma.cspScheduleShiftTemplate.upsert({
      where: { unitId_code: { unitId: unit.id, code: s.code } },
      update: {
        label: s.label,
        startTimeLocal: s.start,
        endTimeLocal: s.end,
        crossesMidnight: s.crosses,
        sortOrder: i,
      },
      create: {
        unitId: unit.id,
        code: s.code,
        label: s.label,
        startTimeLocal: s.start,
        endTimeLocal: s.end,
        crossesMidnight: s.crosses,
        sortOrder: i,
      },
    });
    shiftMeta.set(s.code, {
      id: row.id,
      start: s.start,
      end: s.end,
      crosses: s.crosses,
    });
  }

  const postLabelSet = new Set<string>();
  for (const e of snapshot.employees) {
    const label = defaultPostLabelFor(snapshot.employees, e.employeeNumber, e.teamCode);
    postLabelSet.add(label);
  }
  for (const cell of snapshot.assignmentCells) {
    postLabelSet.add(
      defaultPostLabelFor(snapshot.employees, cell.employeeNumber, cell.teamCode),
    );
  }

  const postIdByLabel = new Map<string, string>();
  for (const label of [...postLabelSet].sort()) {
    const code = postCodeFromLabel(label);
    const row = await prisma.cspSchedulePost.upsert({
      where: { unitId_code: { unitId: unit.id, code } },
      update: { label },
      create: { unitId: unit.id, code, label },
    });
    postIdByLabel.set(label, row.id);
  }

  await prisma.cspCoverageRule.deleteMany({ where: { unitId: unit.id } });
  const coverageAnchor: Record<string, string> = {
    '1st': '1ST SHIFT SECURITY',
    '2nd': '2ND SHIFT SECURITY',
    '3rd': '3RD SHIFT SECURITY',
  };
  for (const shift of SHIFTS) {
    const anchorLabel = coverageAnchor[shift.code];
    const postId =
      postIdByLabel.get(anchorLabel) ?? postIdByLabel.values().next().value;
    if (!postId) continue;
    await prisma.cspCoverageRule.create({
      data: {
        unitId: unit.id,
        postId,
        shiftTemplateId: shiftMeta.get(shift.code)!.id,
        requiredCount: 1,
        effectiveFrom: new Date(`${YEAR}-12-01`),
        needsReview: true,
      },
    });
  }

  const codeSet = new Set<string>();
  for (const c of snapshot.assignmentCells) {
    codeSet.add(c.scheduleCode);
  }
  for (const code of codeSet) {
    await prisma.cspScheduleCode.upsert({
      where: { unitId_code: { unitId: unit.id, code } },
      update: {},
      create: {
        unitId: unit.id,
        code,
        label: code,
        countsAsWork: true,
        needsReview: false,
      },
    });
  }

  const empIdByNumber = new Map<string, string>();
  for (const e of snapshot.employees) {
    const teamId = teamIds.get(e.teamCode);
    const row = await prisma.cspScheduleEmployee.upsert({
      where: {
        unitId_employeeNumber: { unitId: unit.id, employeeNumber: e.employeeNumber },
      },
      update: {
        displayName: e.displayName,
        badgeId: e.badgeId ?? undefined,
        positionCode: e.positionCode?.replace(/\.0$/, '') ?? undefined,
        teamId: teamId ?? undefined,
      },
      create: {
        unitId: unit.id,
        employeeNumber: e.employeeNumber,
        displayName: e.displayName,
        badgeId: e.badgeId ?? undefined,
        positionCode: e.positionCode?.replace(/\.0$/, '') ?? undefined,
        teamId: teamId ?? undefined,
      },
    });
    empIdByNumber.set(e.employeeNumber, row.id);
  }

  await prisma.cspScheduleUnitMember.upsert({
    where: { unitId_userId: { unitId: unit.id, userId: schedulerUser.id } },
    update: { role: CspScheduleUnitRole.SCHEDULER },
    create: {
      unitId: unit.id,
      userId: schedulerUser.id,
      role: CspScheduleUnitRole.SCHEDULER,
    },
  });

  const linkedId = empIdByNumber.get(linkEmpNumber) ?? empIdByNumber.values().next().value;
  if (linkedId) {
    await prisma.cspScheduleUnitMember.upsert({
      where: { unitId_userId: { unitId: unit.id, userId: employeeUser.id } },
      update: { role: CspScheduleUnitRole.EMPLOYEE, employeeId: linkedId },
      create: {
        unitId: unit.id,
        userId: employeeUser.id,
        role: CspScheduleUnitRole.EMPLOYEE,
        employeeId: linkedId,
      },
    });
  }

  const scheduleMonth = await prisma.cspScheduleMonth.upsert({
    where: { unitId_year_month: { unitId: unit.id, year: YEAR, month: MONTH } },
    update: {},
    create: { unitId: unit.id, year: YEAR, month: MONTH },
  });

  assertDestructiveMonthResetAllowed();

  await prisma.cspScheduleMonth.update({
    where: { id: scheduleMonth.id },
    data: { publishedRevisionId: null },
  });
  await prisma.cspScheduleAssignment.deleteMany({
    where: { revision: { scheduleMonthId: scheduleMonth.id } },
  });
  await prisma.cspScheduleAbsence.deleteMany({
    where: { revision: { scheduleMonthId: scheduleMonth.id } },
  });
  await prisma.cspScheduleReplacement.deleteMany({
    where: { revision: { scheduleMonthId: scheduleMonth.id } },
  });
  await prisma.cspScheduleRevision.deleteMany({
    where: { scheduleMonthId: scheduleMonth.id },
  });

  const legacyPostCodes = ['MAIN-GATE', 'SEC-DESK', 'POD-PATROL', 'ESCORT'];
  await prisma.cspSchedulePost.deleteMany({
    where: { unitId: unit.id, code: { in: legacyPostCodes } },
  });

  const keepEmployeeNumbers = [...new Set(snapshot.employees.map((e) => e.employeeNumber))];
  await prisma.cspScheduleUnitMember.updateMany({
    where: {
      unitId: unit.id,
      employee: { employeeNumber: { notIn: keepEmployeeNumbers } },
    },
    data: { employeeId: null },
  });
  const removed = await prisma.cspScheduleEmployee.deleteMany({
    where: {
      unitId: unit.id,
      employeeNumber: { notIn: keepEmployeeNumbers },
    },
  });
  if (removed.count > 0) {
    console.log(`   🧹 Removed ${removed.count} stale roster row(s) (old demo / not in workbook)`);
  }

  const revision = await prisma.cspScheduleRevision.create({
    data: {
      scheduleMonthId: scheduleMonth.id,
      version: 1,
      status: CspScheduleRevisionStatus.PUBLISHED,
      createdByUserId: schedulerUser.id,
      publishedAt: new Date(),
      publishReason: 'December 2026 workbook snapshot (dev)',
    },
  });

  await prisma.cspScheduleMonth.update({
    where: { id: scheduleMonth.id },
    data: { publishedRevisionId: revision.id },
  });

  const batch: Prisma.CspScheduleAssignmentCreateManyInput[] = [];

  for (const cell of snapshot.assignmentCells) {
    const employeeId = empIdByNumber.get(cell.employeeNumber);
    const shift = shiftMeta.get(cell.shiftCode);
    if (!employeeId || !shift) continue;
    const op = operationalDateFromParts(YEAR, MONTH, cell.day, TZ);
    const bounds = shiftBoundsUtc(op, shift.start, shift.end, shift.crosses, TZ);
    const postLabel = defaultPostLabelFor(
      snapshot.employees,
      cell.employeeNumber,
      cell.teamCode,
    );
    const postId = postIdByLabel.get(postLabel);
    batch.push({
      revisionId: revision.id,
      employeeId,
      operationalDate: op,
      startsAt: bounds.startsAt,
      endsAt: bounds.endsAt,
      postId,
      shiftTemplateId: shift.id,
      scheduleCode: cell.scheduleCode,
    });
  }

  const chunk = 800;
  for (let i = 0; i < batch.length; i += chunk) {
    await prisma.cspScheduleAssignment.createMany({
      data: batch.slice(i, i + chunk),
    });
  }

  console.log(`   ✅ ${snapshot.employees.length} employees (real roster names)`);
  console.log(`   ✅ ${batch.length} assignments — full December ${YEAR} work cells`);
  console.log(
    `   ✅ Teams: ${TEAMS.length}, shifts: 3, posts: ${postIdByLabel.size}, schedule codes: ${codeSet.size}`,
  );
  console.log(`   👤 Scheduler: ${schedulerEmail} / ${password}`);
  console.log(`   👤 Employee login → EMP# ${linkEmpNumber} (${employeeEmail})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());