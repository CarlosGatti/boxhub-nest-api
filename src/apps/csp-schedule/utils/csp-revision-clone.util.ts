import { randomUUID } from 'node:crypto';
import { Prisma } from '@prisma/client';

export type RevisionCloneStats = {
  assignments: number;
  absences: number;
  replacements: number;
};

/** Deep-copy assignments, absences, and replacements into a new draft revision. */
export async function cloneRevisionScheduleContent(
  tx: Prisma.TransactionClient,
  sourceRevisionId: string,
  targetRevisionId: string,
): Promise<RevisionCloneStats> {
  const assignments = await tx.cspScheduleAssignment.findMany({
    where: { revisionId: sourceRevisionId },
  });
  const assignmentIdMap = new Map<string, string>();

  if (assignments.length > 0) {
    const rows = assignments.map((a) => {
      const id = randomUUID();
      assignmentIdMap.set(a.id, id);
      return {
        id,
        revisionId: targetRevisionId,
        employeeId: a.employeeId,
        operationalDate: a.operationalDate,
        startsAt: a.startsAt,
        endsAt: a.endsAt,
        postId: a.postId,
        shiftTemplateId: a.shiftTemplateId,
        assignmentType: a.assignmentType,
        scheduleCode: a.scheduleCode,
      };
    });
    const chunk = 800;
    for (let i = 0; i < rows.length; i += chunk) {
      await tx.cspScheduleAssignment.createMany({
        data: rows.slice(i, i + chunk),
      });
    }
  }

  const absences = await tx.cspScheduleAbsence.findMany({
    where: { revisionId: sourceRevisionId },
  });
  const absenceIdMap = new Map<string, string>();
  const absenceRows: Prisma.CspScheduleAbsenceCreateManyInput[] = [];

  for (const a of absences) {
    const assignmentId = assignmentIdMap.get(a.assignmentId);
    if (!assignmentId) {
      continue;
    }
    const id = randomUUID();
    absenceIdMap.set(a.id, id);
    absenceRows.push({
      id,
      revisionId: targetRevisionId,
      assignmentId,
      absenceType: a.absenceType,
      note: a.note,
    });
  }
  if (absenceRows.length > 0) {
    await tx.cspScheduleAbsence.createMany({ data: absenceRows });
  }

  const replacements = await tx.cspScheduleReplacement.findMany({
    where: { revisionId: sourceRevisionId },
  });
  const replacementRows: Prisma.CspScheduleReplacementCreateManyInput[] = [];

  for (const r of replacements) {
    const absenceId = absenceIdMap.get(r.absenceId);
    const originalAssignmentId = assignmentIdMap.get(r.originalAssignmentId);
    if (!absenceId || !originalAssignmentId) {
      continue;
    }
    const coverAssignmentId = r.coverAssignmentId
      ? assignmentIdMap.get(r.coverAssignmentId) ?? null
      : null;
    replacementRows.push({
      id: randomUUID(),
      revisionId: targetRevisionId,
      absenceId,
      originalAssignmentId,
      coverEmployeeId: r.coverEmployeeId,
      coverAssignmentId,
      note: r.note,
    });
  }
  if (replacementRows.length > 0) {
    await tx.cspScheduleReplacement.createMany({ data: replacementRows });
  }

  return {
    assignments: assignments.length,
    absences: absenceRows.length,
    replacements: replacementRows.length,
  };
}