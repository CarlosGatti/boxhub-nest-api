import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CspScheduleRevisionStatus,
  Prisma,
} from '@prisma/client';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { PrismaService } from '../../core/prisma/prisma.service';
import {
  CspAssignReplacementInput,
  CspBatchEditInput,
  CspCreateDraftInput,
  CspDailyRosterInput,
  CspMonthScopeInput,
  CspPreviewNextMonthInput,
  CspPublishInput,
  CspRecordAbsenceInput,
  CspRemoveAbsenceInput,
  CspScheduleMonthQueryInput,
} from './dto/csp-schedule.inputs';
import {
  CspScheduleAccessService,
  CspAccessContext,
} from './csp-schedule-access.service';
import {
  computeCoverageCells,
  CoverageLineInput,
} from './utils/csp-coverage.util';
import { findOverlaps } from './utils/csp-overlap.util';
import {
  previewMonthFromRotation,
  RotationPatternEntry,
} from './utils/csp-rotation.util';
import {
  buildCallOffsTracker,
  daysOffPatternFromNote,
} from './utils/csp-call-offs.util';
import { cloneRevisionScheduleContent } from './utils/csp-revision-clone.util';
import {
  civilDateKey,
  daysInMonth,
  operationalDateFromParts,
  shiftBoundsUtc,
} from './utils/csp-time.util';
import {
  CspAbsenceType as GqlCspAbsenceType,
  CspAssignmentType as GqlCspAssignmentType,
  CspScheduleRevisionStatus as GqlCspScheduleRevisionStatus,
  CspScheduleUnitRole as GqlCspScheduleUnitRole,
} from './csp-schedule-graphql.enums';
import {
  CspAssignmentView,
  CspBatchEditResult,
  CspCreateDraftResult,
  CspCoverageView,
  CspDailyRosterView,
  CspMyScheduleResult,
  CspPreviewMonthResult,
  CspPublishResult,
  CspRevisionCompareView,
  CspCallOffsTrackerView,
  CspScheduleMonthView,
  CspUnitContextView,
} from './types/csp-schedule.types';
import { CspScheduleUnitRole as PrismaUnitRole } from '@prisma/client';

dayjs.extend(utc);
dayjs.extend(timezone);

type LoadedRevision = {
  id: string;
  version: number;
  status: CspScheduleRevisionStatus;
  lockVersion: number;
  publishedAt: Date | null;
  scheduleMonthId: string;
};

@Injectable()
export class CspScheduleService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: CspScheduleAccessService,
  ) {}

  private dateKey(d: Date, _tz: string): string {
    return civilDateKey(d);
  }

  async cspUnitContext(
    userId: number,
    unitCode: string,
  ): Promise<CspUnitContextView> {
    const access = await this.access.resolveAccess(userId, unitCode);
    const unit = await this.prisma.cspScheduleUnit.findUniqueOrThrow({
      where: { id: access.unitId },
    });
    const canEdit =
      access.role === PrismaUnitRole.UNIT_ADMIN ||
      access.role === PrismaUnitRole.SCHEDULER;
    const canViewDraft = access.role !== PrismaUnitRole.EMPLOYEE;
    return {
      unitCode: unit.code,
      unitName: unit.name,
      timezone: unit.timezone,
      role: access.role as GqlCspScheduleUnitRole,
      employeeId: access.employeeId,
      canEditSchedule: canEdit,
      canViewDraft,
    };
  }

  private async getMonth(unitId: string, year: number, month: number) {
    const row = await this.prisma.cspScheduleMonth.findUnique({
      where: { unitId_year_month: { unitId, year, month } },
    });
    if (!row) {
      throw new NotFoundException('Schedule month not configured');
    }
    return row;
  }

  private async resolveRevision(
    access: CspAccessContext,
    year: number,
    month: number,
    revisionId?: string | null,
    requirePublished?: boolean,
  ): Promise<LoadedRevision> {
    const scheduleMonth = await this.getMonth(access.unitId, year, month);
    if (revisionId) {
      const rev = await this.prisma.cspScheduleRevision.findFirst({
        where: { id: revisionId, scheduleMonthId: scheduleMonth.id },
      });
      if (!rev) {
        throw new NotFoundException('Revision not found');
      }
      if (rev.status === CspScheduleRevisionStatus.DRAFT) {
        this.access.assertCanViewDraft(access);
      }
      if (requirePublished && rev.status !== CspScheduleRevisionStatus.PUBLISHED) {
        throw new ForbiddenPublished();
      }
      return rev;
    }
    if (requirePublished && scheduleMonth.publishedRevisionId) {
      const rev = await this.prisma.cspScheduleRevision.findUnique({
        where: { id: scheduleMonth.publishedRevisionId },
      });
      if (!rev) {
        throw new NotFoundException('Published revision missing');
      }
      return rev;
    }
  const draft = await this.prisma.cspScheduleRevision.findFirst({
      where: {
        scheduleMonthId: scheduleMonth.id,
        status: CspScheduleRevisionStatus.DRAFT,
      },
      orderBy: { version: 'desc' },
    });
    if (draft) {
      this.access.assertCanViewDraft(access);
      return draft;
    }
    if (scheduleMonth.publishedRevisionId) {
      const rev = await this.prisma.cspScheduleRevision.findUnique({
        where: { id: scheduleMonth.publishedRevisionId },
      });
      if (rev) {
        return rev;
      }
    }
    throw new NotFoundException('No schedule revision available');
  }

  private async loadAssignmentViews(
    revisionId: string,
    tz: string,
    filters?: {
      employeeId?: string;
      operationalDate?: Date;
      teamId?: string;
      shiftTemplateId?: string;
      search?: string;
    },
  ): Promise<CspAssignmentView[]> {
    const where: Prisma.CspScheduleAssignmentWhereInput = { revisionId };
    if (filters?.employeeId) {
      where.employeeId = filters.employeeId;
    }
    if (filters?.operationalDate) {
      where.operationalDate = filters.operationalDate;
    }
    if (filters?.shiftTemplateId) {
      where.shiftTemplateId = filters.shiftTemplateId;
    }
    if (filters?.teamId || filters?.search) {
      where.employee = {};
      if (filters.teamId) {
        where.employee.teamId = filters.teamId;
      }
      if (filters.search) {
        where.employee.OR = [
          { displayName: { contains: filters.search, mode: 'insensitive' } },
          { employeeNumber: { contains: filters.search, mode: 'insensitive' } },
        ];
      }
    }

    const rows = await this.prisma.cspScheduleAssignment.findMany({
      where,
      include: {
        absences: true,
        replacementsAsOriginal: { include: { coverEmployee: true } },
        shiftTemplate: true,
        post: true,
        employee: true,
      },
      orderBy: [{ operationalDate: 'asc' }, { startsAt: 'asc' }],
    });

    const absentIds = new Set<string>();
    const coverAssignmentIds = new Set<string>();
    for (const a of rows) {
      if (a.absences.length > 0) {
        absentIds.add(a.id);
      }
      for (const replacement of a.replacementsAsOriginal) {
        if (replacement.coverAssignmentId) {
          coverAssignmentIds.add(replacement.coverAssignmentId);
        }
      }
    }

    return rows.map((a) => {
      const replacement = a.replacementsAsOriginal[0];
      const absence = a.absences[0];
      return {
        id: a.id,
        employeeId: a.employeeId,
        operationalDate: a.operationalDate,
        startsAt: a.startsAt,
        endsAt: a.endsAt,
        postId: a.postId,
        shiftTemplateId: a.shiftTemplateId,
        shiftCode: a.shiftTemplate.code,
        shiftLabel: a.shiftTemplate.label,
        postCode: a.post?.code ?? null,
        postLabel: a.post?.label ?? null,
        employeeNumber: a.employee.employeeNumber,
        employeeDisplayName: a.employee.displayName,
        assignmentType: a.assignmentType as GqlCspAssignmentType,
        scheduleCode: a.scheduleCode,
        absent: absentIds.has(a.id),
        absenceId: absence?.id ?? null,
        absenceType: (absence?.absenceType as GqlCspAbsenceType) ?? null,
        isReplacementCover: coverAssignmentIds.has(a.id),
        replacementCoverEmployeeId: replacement?.coverEmployeeId ?? null,
        replacementCoverDisplayName: replacement?.coverEmployee.displayName ?? null,
        replacementCoverEmployeeNumber: replacement?.coverEmployee.employeeNumber ?? null,
        replacementNote: replacement?.note ?? null,
      };
    });
  }

  private revisionView(rev: LoadedRevision) {
    return {
      id: rev.id,
      version: rev.version,
      status: rev.status as GqlCspScheduleRevisionStatus,
      lockVersion: rev.lockVersion,
      publishedAt: rev.publishedAt,
    };
  }

  async cspMySchedule(
    userId: number,
    unitCode: string,
    from: Date,
    to: Date,
  ): Promise<CspMyScheduleResult> {
    const access = await this.access.resolveAccess(userId, unitCode);
    const employeeId = this.access.filterEmployeeIdForSelf(access);
    if (!employeeId) {
      throw new BadRequestException('Employee profile not linked');
    }
    const fromD = dayjs(from).tz(access.timezone).startOf('day');
    const assignments: CspAssignmentView[] = [];
    let revisionUsed: LoadedRevision | null = null;

    let cur = fromD;
    const end = dayjs(to).tz(access.timezone).endOf('day');
    while (cur.isBefore(end)) {
      const year = cur.year();
      const month = cur.month() + 1;
      try {
        const rev = await this.resolveRevision(
          access,
          year,
          month,
          null,
          true,
        );
        revisionUsed = rev;
        const dayAssignments = await this.loadAssignmentViews(rev.id, access.timezone, {
          employeeId,
          operationalDate: cur.toDate(),
        });
        assignments.push(...dayAssignments);
      } catch {
        // month without publish — skip
      }
      cur = cur.add(1, 'day');
    }

    if (!revisionUsed) {
      throw new NotFoundException('No published schedule in range');
    }

    return {
      revision: this.revisionView(revisionUsed),
      assignments,
      changesSinceLastPublish: null,
    };
  }

  async cspScheduleMonth(
    userId: number,
    input: CspScheduleMonthQueryInput,
  ): Promise<CspScheduleMonthView> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    const publishedOnly = access.role === 'EMPLOYEE';
    const rev = await this.resolveRevision(
      access,
      input.year,
      input.month,
      input.revisionId,
      publishedOnly,
    );
    const dim = daysInMonth(input.year, input.month);
    const employees = await this.prisma.cspScheduleEmployee.findMany({
      where: {
        unitId: access.unitId,
        active: true,
        ...(input.teamId ? { teamId: input.teamId } : {}),
        ...(input.search
          ? {
              OR: [
                { displayName: { contains: input.search, mode: 'insensitive' } },
                { employeeNumber: { contains: input.search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { employeeNumber: 'asc' },
    });

    const all = await this.loadAssignmentViews(rev.id, access.timezone, {
      teamId: input.teamId,
      shiftTemplateId: input.shiftTemplateId,
      search: input.search,
    });

    const byEmpDay = new Map<string, CspAssignmentView[]>();
    for (const a of all) {
      const key = `${a.employeeId}|${this.dateKey(a.operationalDate, access.timezone)}`;
      const list = byEmpDay.get(key) ?? [];
      list.push(a);
      byEmpDay.set(key, list);
    }

    const rows = employees.map((employee) => ({
      employee: {
        id: employee.id,
        employeeNumber: employee.employeeNumber,
        badgeId: employee.badgeId,
        displayName: employee.displayName,
        teamId: employee.teamId,
      },
      days: Array.from({ length: dim }, (_, i) => {
        const day = i + 1;
        const op = operationalDateFromParts(
          input.year,
          input.month,
          day,
          access.timezone,
        );
        const key = `${employee.id}|${this.dateKey(op, access.timezone)}`;
        return {
          day,
          assignments: byEmpDay.get(key) ?? [],
        };
      }),
    }));

    return {
      year: input.year,
      month: input.month,
      revision: this.revisionView(rev),
      rows,
    };
  }

  async cspCallOffsTracker(
    userId: number,
    input: CspScheduleMonthQueryInput,
  ): Promise<CspCallOffsTrackerView> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    const publishedOnly = access.role === 'EMPLOYEE';
    const rev = await this.resolveRevision(
      access,
      input.year,
      input.month,
      input.revisionId,
      publishedOnly,
    );

    let absences = await this.prisma.cspScheduleAbsence.findMany({
      where: { revisionId: rev.id },
      include: {
        replacements: { include: { coverEmployee: true } },
        assignment: {
          include: {
            employee: { include: { team: true } },
            post: true,
          },
        },
      },
    });

    if (input.teamId) {
      absences = absences.filter(
        (a) => a.assignment.employee.teamId === input.teamId,
      );
    }
    if (input.shiftTemplateId) {
      absences = absences.filter(
        (a) => a.assignment.shiftTemplateId === input.shiftTemplateId,
      );
    }
    if (input.search?.trim()) {
      const q = input.search.trim().toLowerCase();
      absences = absences.filter((a) => {
        const e = a.assignment.employee;
        return (
          e.displayName.toLowerCase().includes(q) ||
          e.employeeNumber.toLowerCase().includes(q)
        );
      });
    }

    absences.sort(
      (a, b) =>
        a.assignment.operationalDate.getTime() -
        b.assignment.operationalDate.getTime(),
    );

    return this.buildCallOffsView(
      input.year,
      input.month,
      access.timezone,
      rev,
      absences,
    );
  }

  private buildCallOffsView(
    year: number,
    month: number,
    tz: string,
    rev: LoadedRevision,
    absences: Array<{
      id: string;
      absenceType: string;
      note: string | null;
      replacements: Array<{
        coverEmployeeId: string;
        note: string | null;
        coverEmployee: { displayName: string; employeeNumber: string };
      }>;
      assignment: {
        id: string;
        scheduleCode: string | null;
        operationalDate: Date;
        employee: {
          id: string;
          employeeNumber: string;
          displayName: string;
          badgeId: string | null;
          team: { label: string } | null;
        };
        post: { label: string } | null;
      };
    }>,
  ): CspCallOffsTrackerView {
    const rows = absences.map((a) => {
      const emp = a.assignment.employee;
      const area =
        a.assignment.post?.label?.replace(/\s+/g, ' ').trim() ??
        emp.team?.label?.replace(/\s+/g, ' ').trim() ??
        null;
      const covered = a.replacements.length > 0;
      return {
        absenceId: a.id,
        assignmentId: a.assignment.id,
        employeeId: emp.id,
        employeeNumber: emp.employeeNumber,
        displayName: emp.displayName,
        badgeId: emp.badgeId,
        areaLabel: area,
        scheduleCode: a.assignment.scheduleCode,
        daysOffPattern: daysOffPatternFromNote(a.note),
        absenceType: a.absenceType,
        note: a.note,
        operationalDate: a.assignment.operationalDate,
        covered,
        coverEmployeeId: covered ? a.replacements[0].coverEmployeeId : null,
        coverDisplayName: covered ? a.replacements[0].coverEmployee.displayName : null,
        coverEmployeeNumber: covered
          ? a.replacements[0].coverEmployee.employeeNumber
          : null,
        coverNote: covered ? a.replacements[0].note : null,
      };
    });

    const days = buildCallOffsTracker(year, month, tz, rows).map((d) => ({
      day: d.day,
      entries: d.entries.map((e) => ({
        ...e,
        absenceType: e.absenceType as GqlCspAbsenceType,
      })),
    }));

    return {
      year,
      month,
      revision: this.revisionView(rev),
      days,
    };
  }

  async cspDailyRoster(
    userId: number,
    input: CspDailyRosterInput,
  ): Promise<CspDailyRosterView> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    const publishedOnly = access.role === 'EMPLOYEE';
    const d = dayjs(input.operationalDate).tz(access.timezone);
    const rev = await this.resolveRevision(
      access,
      d.year(),
      d.month() + 1,
      input.revisionId,
      publishedOnly,
    );
    const opDate = d.startOf('day').toDate();
    const shifts = await this.prisma.cspScheduleShiftTemplate.findMany({
      where: { unitId: access.unitId },
      orderBy: { sortOrder: 'asc' },
    });
    const assignments = await this.loadAssignmentViews(rev.id, access.timezone, {
      operationalDate: opDate,
      teamId: input.teamId,
      shiftTemplateId: input.shiftTemplateId,
    });
    const coverage = await this.cspCoverage(userId, {
      unitCode: input.unitCode,
      year: d.year(),
      month: d.month() + 1,
      revisionId: rev.id,
    });
    const pendingByShift = new Map<string, number>();
    for (const cell of coverage.cells) {
      if (cell.operationalDateKey === this.dateKey(opDate, access.timezone)) {
        pendingByShift.set(
          cell.shiftTemplateId,
          (pendingByShift.get(cell.shiftTemplateId) ?? 0) + cell.pending,
        );
      }
    }

    return {
      operationalDate: opDate,
      revision: this.revisionView(rev),
      shifts: shifts.map((s) => ({
        shiftTemplateId: s.id,
        shiftCode: s.code,
        assignments: assignments.filter((a) => a.shiftTemplateId === s.id),
        shortageCount: pendingByShift.get(s.id) ?? 0,
      })),
    };
  }

  async cspCoverage(
    userId: number,
    input: CspMonthScopeInput & { revisionId?: string },
  ): Promise<CspCoverageView> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    const publishedOnly = access.role === 'EMPLOYEE';
    const rev = await this.resolveRevision(
      access,
      input.year,
      input.month,
      input.revisionId,
      publishedOnly,
    );
    if (rev.status === CspScheduleRevisionStatus.DRAFT) {
      this.access.assertCanViewDraft(access);
    }
    const assignments = await this.prisma.cspScheduleAssignment.findMany({
      where: { revisionId: rev.id },
      include: { absences: true },
    });
    const replacementCovers = await this.prisma.cspScheduleReplacement.findMany({
      where: { revisionId: rev.id },
    });
    const coverAssignmentIds = new Set(
      replacementCovers
        .map((r) => r.coverAssignmentId)
        .filter(Boolean) as string[],
    );

    const lines: CoverageLineInput[] = assignments.map((a) => ({
      assignmentId: a.id,
      employeeId: a.employeeId,
      postId: a.postId,
      shiftTemplateId: a.shiftTemplateId,
      operationalDateKey: this.dateKey(a.operationalDate, access.timezone),
      absent: a.absences.length > 0,
      isReplacementCover: coverAssignmentIds.has(a.id),
    }));

    const rules = await this.prisma.cspCoverageRule.findMany({
      where: { unitId: access.unitId },
    });

    const cells = computeCoverageCells(
      rules.map((r) => ({
        postId: r.postId,
        shiftTemplateId: r.shiftTemplateId,
        weekday: r.weekday,
        requiredCount: r.requiredCount,
        needsReview: r.needsReview,
      })),
      lines,
    );

    return {
      revision: this.revisionView(rev),
      cells,
    };
  }

  async cspCreateDraft(
    userId: number,
    input: CspCreateDraftInput,
  ): Promise<CspCreateDraftResult> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);
    if (input.idempotencyKey) {
      const cached = await this.checkIdempotency(
        access.unitId,
        input.idempotencyKey,
      );
      if (cached) {
        return cached as unknown as CspCreateDraftResult;
      }
    }

    const month = await this.prisma.cspScheduleMonth.upsert({
      where: {
        unitId_year_month: {
          unitId: access.unitId,
          year: input.year,
          month: input.month,
        },
      },
      create: {
        unitId: access.unitId,
        year: input.year,
        month: input.month,
      },
      update: {},
    });

    const existingDraft = await this.prisma.cspScheduleRevision.findFirst({
      where: {
        scheduleMonthId: month.id,
        status: CspScheduleRevisionStatus.DRAFT,
      },
    });
    if (existingDraft) {
      throw new ConflictException('Draft already exists for this month');
    }

    const sourceRevisionId =
      input.parentRevisionId ?? month.publishedRevisionId ?? null;
    if (input.parentRevisionId) {
      const parent = await this.prisma.cspScheduleRevision.findFirst({
        where: {
          id: input.parentRevisionId,
          scheduleMonthId: month.id,
        },
      });
      if (!parent) {
        throw new BadRequestException(
          'parentRevisionId not found for this schedule month',
        );
      }
    }

    const last = await this.prisma.cspScheduleRevision.findFirst({
      where: { scheduleMonthId: month.id },
      orderBy: { version: 'desc' },
    });
    const version = (last?.version ?? 0) + 1;

    const { rev, cloneStats } = await this.prisma.$transaction(async (tx) => {
      const draft = await tx.cspScheduleRevision.create({
        data: {
          scheduleMonthId: month.id,
          version,
          status: CspScheduleRevisionStatus.DRAFT,
          createdByUserId: userId,
          parentRevisionId: sourceRevisionId,
          correctionNote: input.correctionNote,
        },
      });

      let cloneStats = { assignments: 0, absences: 0, replacements: 0 };
      if (sourceRevisionId) {
        cloneStats = await cloneRevisionScheduleContent(
          tx,
          sourceRevisionId,
          draft.id,
        );
      }

      await this.audit(
        access.unitId,
        userId,
        draft.id,
        'CREATE_DRAFT',
        {
          version,
          parentRevisionId: sourceRevisionId,
          ...cloneStats,
        },
        tx,
      );

      return { rev: draft, cloneStats };
    });

    const result = {
      revisionId: rev.id,
      version: rev.version,
      lockVersion: rev.lockVersion,
    };
    await this.storeIdempotency(
      access.unitId,
      input.idempotencyKey,
      'CREATE_DRAFT',
      rev.id,
      result,
    );
    return result;
  }

  async cspBatchEdit(
    userId: number,
    input: CspBatchEditInput,
  ): Promise<CspBatchEditResult> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);
    const conflicts: string[] = [];

    return this.prisma.$transaction(async (tx) => {
      const rev = await tx.cspScheduleRevision.findUnique({
        where: { id: input.revisionId },
        include: { scheduleMonth: true },
      });
      if (!rev || rev.scheduleMonth.unitId !== access.unitId) {
        throw new NotFoundException('Revision not found');
      }
      if (rev.status !== CspScheduleRevisionStatus.DRAFT) {
        throw new BadRequestException('Only draft revisions can be edited');
      }
      if (rev.lockVersion !== input.expectedLockVersion) {
        throw new ConflictException({
          code: 'LOCK_VERSION_MISMATCH',
          message: 'Schedule was updated by someone else',
          lockVersion: rev.lockVersion,
        });
      }

      const shifts = await tx.cspScheduleShiftTemplate.findMany({
        where: { unitId: access.unitId },
      });
      const shiftById = new Map(shifts.map((s) => [s.id, s]));
      let updated = 0;

      for (const edit of input.edits) {
        if (edit.delete && edit.id) {
          await tx.cspScheduleAssignment.delete({ where: { id: edit.id } });
          updated += 1;
          continue;
        }
        const shift = shiftById.get(edit.shiftTemplateId);
        if (!shift) {
          conflicts.push(`Unknown shift ${edit.shiftTemplateId}`);
          continue;
        }
        const bounds = shiftBoundsUtc(
          edit.operationalDate,
          shift.startTimeLocal,
          shift.endTimeLocal,
          shift.crossesMidnight,
          access.timezone,
        );
        const existing = await tx.cspScheduleAssignment.findMany({
          where: {
            revisionId: rev.id,
            employeeId: edit.employeeId,
          },
        });
        const overlap = findOverlaps(
          { ...bounds, id: edit.id },
          existing.map((e) => ({
            id: e.id,
            startsAt: e.startsAt,
            endsAt: e.endsAt,
          })),
          { allowAdjacent: access.allowAdjacentShifts },
        );
        if (overlap.length > 0) {
          conflicts.push(
            `Overlap for employee ${edit.employeeId} on ${this.dateKey(edit.operationalDate, access.timezone)}`,
          );
          continue;
        }
        if (edit.id) {
          await tx.cspScheduleAssignment.update({
            where: { id: edit.id },
            data: {
              employeeId: edit.employeeId,
              operationalDate: edit.operationalDate,
              startsAt: bounds.startsAt,
              endsAt: bounds.endsAt,
              postId: edit.postId,
              shiftTemplateId: edit.shiftTemplateId,
              assignmentType: edit.assignmentType,
              scheduleCode: edit.scheduleCode,
            },
          });
        } else {
          await tx.cspScheduleAssignment.create({
            data: {
              revisionId: rev.id,
              employeeId: edit.employeeId,
              operationalDate: edit.operationalDate,
              startsAt: bounds.startsAt,
              endsAt: bounds.endsAt,
              postId: edit.postId,
              shiftTemplateId: edit.shiftTemplateId,
              assignmentType: edit.assignmentType ?? 'REGULAR',
              scheduleCode: edit.scheduleCode,
            },
          });
        }
        updated += 1;
      }

      const updatedRev = await tx.cspScheduleRevision.update({
        where: { id: rev.id },
        data: { lockVersion: { increment: 1 } },
      });

      await this.audit(
        access.unitId,
        userId,
        rev.id,
        'BATCH_EDIT',
        { updated, conflicts },
        tx,
      );

      return {
        lockVersion: updatedRev.lockVersion,
        updatedCount: updated,
        conflicts,
      };
    });
  }

  async cspPublish(
    userId: number,
    input: CspPublishInput,
  ): Promise<CspPublishResult> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);

    return this.prisma.$transaction(async (tx) => {
      const rev = await tx.cspScheduleRevision.findUnique({
        where: { id: input.revisionId },
        include: { scheduleMonth: true },
      });
      if (!rev || rev.scheduleMonth.unitId !== access.unitId) {
        throw new NotFoundException('Revision not found');
      }
      if (rev.status !== CspScheduleRevisionStatus.DRAFT) {
        throw new BadRequestException('Only drafts can be published');
      }
      if (rev.lockVersion !== input.expectedLockVersion) {
        throw new ConflictException('LOCK_VERSION_MISMATCH');
      }

      const coverage = await this.cspCoverage(userId, {
        unitCode: input.unitCode,
        year: rev.scheduleMonth.year,
        month: rev.scheduleMonth.month,
        revisionId: rev.id,
      });
      const unresolved = coverage.cells.filter((c) => c.pending > 0);
      if (unresolved.length > 0) {
        throw new BadRequestException({
          code: 'UNRESOLVED_COVERAGE',
          message: 'Cannot publish with pending coverage gaps',
          pendingCells: unresolved.length,
        });
      }

      await tx.cspScheduleRevision.updateMany({
        where: {
          scheduleMonthId: rev.scheduleMonthId,
          status: CspScheduleRevisionStatus.PUBLISHED,
        },
        data: { status: CspScheduleRevisionStatus.ARCHIVED },
      });

      const published = await tx.cspScheduleRevision.update({
        where: { id: rev.id },
        data: {
          status: CspScheduleRevisionStatus.PUBLISHED,
          publishedAt: new Date(),
          publishReason: input.reason,
          lockVersion: { increment: 1 },
        },
      });

      await tx.cspScheduleMonth.update({
        where: { id: rev.scheduleMonthId },
        data: { publishedRevisionId: published.id },
      });

      await this.audit(access.unitId, userId, published.id, 'PUBLISH', {
        reason: input.reason,
      }, tx);

      return {
        publishedRevisionId: published.id,
        version: published.version,
      };
    });
  }

  async cspRecordAbsence(userId: number, input: CspRecordAbsenceInput) {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);
    return this.prisma.$transaction(async (tx) => {
      const rev = await this.assertDraftLock(tx, input.revisionId, access, input.expectedLockVersion);
      const absence = await tx.cspScheduleAbsence.create({
        data: {
          revisionId: rev.id,
          assignmentId: input.assignmentId,
          absenceType: input.absenceType ?? 'CALL_OFF',
          note: input.note,
        },
      });
      await tx.cspScheduleRevision.update({
        where: { id: rev.id },
        data: { lockVersion: { increment: 1 } },
      });
      return absence;
    });
  }

  async cspRemoveAbsence(userId: number, input: CspRemoveAbsenceInput) {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);
    if (!input.absenceId && !input.assignmentId) {
      throw new BadRequestException('absenceId or assignmentId is required');
    }
    return this.prisma.$transaction(async (tx) => {
      const rev = await this.assertDraftLock(
        tx,
        input.revisionId,
        access,
        input.expectedLockVersion,
      );
      const absence = input.absenceId
        ? await tx.cspScheduleAbsence.findFirst({
            where: { id: input.absenceId, revisionId: rev.id },
            include: { replacements: true },
          })
        : await tx.cspScheduleAbsence.findFirst({
            where: { assignmentId: input.assignmentId, revisionId: rev.id },
            include: { replacements: true },
          });
      if (!absence) {
        throw new NotFoundException('Absence not found');
      }
      const coverAssignmentIds = absence.replacements
        .map((r) => r.coverAssignmentId)
        .filter((id): id is string => Boolean(id));
      await tx.cspScheduleAbsence.delete({ where: { id: absence.id } });
      if (coverAssignmentIds.length > 0) {
        await tx.cspScheduleAssignment.deleteMany({
          where: { id: { in: coverAssignmentIds }, revisionId: rev.id },
        });
      }
      const updated = await tx.cspScheduleRevision.update({
        where: { id: rev.id },
        data: { lockVersion: { increment: 1 } },
      });
      await this.audit(
        access.unitId,
        userId,
        rev.id,
        'REMOVE_ABSENCE',
        {
          absenceId: absence.id,
          assignmentId: absence.assignmentId,
          removedCoverCount: coverAssignmentIds.length,
        },
        tx,
      );
      return {
        absenceId: absence.id,
        assignmentId: absence.assignmentId,
        lockVersion: updated.lockVersion,
        removedCoverCount: coverAssignmentIds.length,
      };
    });
  }

  async cspAssignReplacement(
    userId: number,
    input: CspAssignReplacementInput,
  ) {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);
    return this.prisma.$transaction(async (tx) => {
      const rev = await this.assertDraftLock(
        tx,
        input.revisionId,
        access,
        input.expectedLockVersion,
      );
      const absence = await tx.cspScheduleAbsence.findUnique({
        where: { id: input.absenceId },
        include: { assignment: true },
      });
      if (!absence || absence.revisionId !== rev.id) {
        throw new NotFoundException('Absence not found');
      }
      const orig = absence.assignment;
      const bounds = {
        startsAt: orig.startsAt,
        endsAt: orig.endsAt,
      };
      const existing = await tx.cspScheduleAssignment.findMany({
        where: { revisionId: rev.id, employeeId: input.coverEmployeeId },
      });
      const overlap = findOverlaps(bounds, existing, {
        allowAdjacent: access.allowAdjacentShifts,
      });
      if (overlap.length > 0) {
        throw new ConflictException('Cover employee has overlapping shift');
      }
      const coverAssignment = await tx.cspScheduleAssignment.create({
        data: {
          revisionId: rev.id,
          employeeId: input.coverEmployeeId,
          operationalDate: orig.operationalDate,
          startsAt: orig.startsAt,
          endsAt: orig.endsAt,
          postId: orig.postId,
          shiftTemplateId: orig.shiftTemplateId,
          assignmentType: orig.assignmentType,
          scheduleCode: orig.scheduleCode,
        },
      });
      const replacement = await tx.cspScheduleReplacement.create({
        data: {
          revisionId: rev.id,
          absenceId: absence.id,
          originalAssignmentId: orig.id,
          coverEmployeeId: input.coverEmployeeId,
          coverAssignmentId: coverAssignment.id,
          note: input.note,
        },
      });
      await tx.cspScheduleRevision.update({
        where: { id: rev.id },
        data: { lockVersion: { increment: 1 } },
      });
      return replacement;
    });
  }

  async cspPreviewNextMonth(
    userId: number,
    input: CspPreviewNextMonthInput,
  ): Promise<CspPreviewMonthResult> {
    const access = await this.access.resolveAccess(userId, input.unitCode);
    this.access.assertCanEdit(access);
    let nextYear = input.year;
    let nextMonth = input.month + 1;
    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }
    const dayCount = daysInMonth(nextYear, nextMonth);
    if (!input.useRotation) {
      return {
        year: nextYear,
        month: nextMonth,
        dayCount,
        pendingPatternGaps: [],
        preview: [],
      };
    }
    const rotation = await this.prisma.cspScheduleRotation.findFirst({
      where: {
        unitId: access.unitId,
        ...(input.rotationId ? { id: input.rotationId } : {}),
      },
      orderBy: { effectiveFrom: 'desc' },
    });
    if (!rotation) {
      return {
        year: nextYear,
        month: nextMonth,
        dayCount,
        pendingPatternGaps: [{ reason: 'NO_ROTATION_CONFIGURED' }],
        preview: [],
      };
    }
    const pattern = rotation.pattern as RotationPatternEntry[];
    const preview = previewMonthFromRotation(
      nextYear,
      nextMonth,
      rotation.anchorDate,
      pattern,
      access.timezone,
    );
    return {
      year: nextYear,
      month: nextMonth,
      dayCount,
      pendingPatternGaps: [],
      preview,
    };
  }

  async cspCompareRevisions(
    userId: number,
    unitCode: string,
    fromRevisionId: string,
    toRevisionId: string,
  ): Promise<CspRevisionCompareView> {
    const access = await this.access.resolveAccess(userId, unitCode);
    this.access.assertCanViewDraft(access);
    const [fromRows, toRows] = await Promise.all([
      this.prisma.cspScheduleAssignment.findMany({
        where: { revisionId: fromRevisionId },
      }),
      this.prisma.cspScheduleAssignment.findMany({
        where: { revisionId: toRevisionId },
      }),
    ]);
    const key = (r: { employeeId: string; operationalDate: Date; shiftTemplateId: string }) =>
      `${r.employeeId}|${r.operationalDate.toISOString()}|${r.shiftTemplateId}`;
    const fromMap = new Map(fromRows.map((r) => [key(r), r]));
    const toMap = new Map(toRows.map((r) => [key(r), r]));
    const added: string[] = [];
    const removed: string[] = [];
    for (const k of toMap.keys()) {
      if (!fromMap.has(k)) {
        added.push(k);
      }
    }
    for (const k of fromMap.keys()) {
      if (!toMap.has(k)) {
        removed.push(k);
      }
    }
    return {
      fromRevisionId,
      toRevisionId,
      diff: { addedCount: added.length, removedCount: removed.length, added, removed },
    };
  }

  private async assertDraftLock(
    tx: Prisma.TransactionClient,
    revisionId: string,
    access: CspAccessContext,
    expectedLockVersion: number,
  ) {
    const rev = await tx.cspScheduleRevision.findUnique({
      where: { id: revisionId },
      include: { scheduleMonth: true },
    });
    if (!rev || rev.scheduleMonth.unitId !== access.unitId) {
      throw new NotFoundException('Revision not found');
    }
    if (rev.status !== CspScheduleRevisionStatus.DRAFT) {
      throw new BadRequestException('Draft required');
    }
    if (rev.lockVersion !== expectedLockVersion) {
      throw new ConflictException('LOCK_VERSION_MISMATCH');
    }
    return rev;
  }

  private async audit(
    unitId: string,
    actorUserId: number,
    revisionId: string,
    action: string,
    payload?: unknown,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx ?? this.prisma;
    await client.cspScheduleAuditEvent.create({
      data: {
        unitId,
        revisionId,
        actorUserId,
        action,
        payload: payload as Prisma.InputJsonValue,
      },
    });
  }

  private async checkIdempotency(unitId: string, key: string) {
    if (!key) {
      return null;
    }
    const row = await this.prisma.cspScheduleIdempotency.findUnique({
      where: { unitId_key: { unitId, key } },
    });
    return row?.result ?? null;
  }

  private async storeIdempotency(
    unitId: string,
    key: string | undefined,
    operation: string,
    revisionId: string,
    result: unknown,
  ) {
    if (!key) {
      return;
    }
    await this.prisma.cspScheduleIdempotency.upsert({
      where: { unitId_key: { unitId, key } },
      create: {
        unitId,
        key,
        operation,
        revisionId,
        result: result as Prisma.InputJsonValue,
      },
      update: {
        operation,
        revisionId,
        result: result as Prisma.InputJsonValue,
      },
    });
  }
}

class ForbiddenPublished extends NotFoundException {
  constructor() {
    super('Published revision required');
  }
}