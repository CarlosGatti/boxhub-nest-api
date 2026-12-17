export type CoverageLineInput = {
  assignmentId: string;
  employeeId: string;
  postId: string | null;
  shiftTemplateId: string;
  operationalDateKey: string;
  absent: boolean;
  isReplacementCover: boolean;
};

export type CoverageRuleInput = {
  postId: string;
  shiftTemplateId: string;
  weekday: number | null;
  requiredCount: number;
  needsReview: boolean;
};

export type CoverageCell = {
  operationalDateKey: string;
  shiftTemplateId: string;
  postId: string;
  required: number;
  filled: number;
  pending: number;
  surplus: number;
  needsReview: boolean;
  assignmentIds: string[];
};

export function weekdayFromDateKey(dateKey: string): number {
  const d = new Date(`${dateKey}T12:00:00.000Z`);
  return d.getUTCDay();
}

export function computeCoverageCells(
  rules: CoverageRuleInput[],
  lines: CoverageLineInput[],
): CoverageCell[] {
  const cells = new Map<string, CoverageCell>();

  for (const rule of rules) {
    const dates = new Set(
      lines
        .filter((l) => l.postId === rule.postId && l.shiftTemplateId === rule.shiftTemplateId)
        .map((l) => l.operationalDateKey),
    );
    for (const dateKey of dates) {
      if (rule.weekday !== null && weekdayFromDateKey(dateKey) !== rule.weekday) {
        continue;
      }
      const key = `${dateKey}|${rule.shiftTemplateId}|${rule.postId}`;
      if (!cells.has(key)) {
        cells.set(key, {
          operationalDateKey: dateKey,
          shiftTemplateId: rule.shiftTemplateId,
          postId: rule.postId,
          required: rule.requiredCount,
          filled: 0,
          pending: 0,
          surplus: 0,
          needsReview: rule.needsReview,
          assignmentIds: [],
        });
      }
    }
  }

  const distinctByCell = new Map<string, Set<string>>();

  for (const line of lines) {
    if (!line.postId) {
      continue;
    }
    const key = `${line.operationalDateKey}|${line.shiftTemplateId}|${line.postId}`;
    let cell = cells.get(key);
    if (!cell) {
      cell = {
        operationalDateKey: line.operationalDateKey,
        shiftTemplateId: line.shiftTemplateId,
        postId: line.postId,
        required: 0,
        filled: 0,
        pending: 0,
        surplus: 0,
        needsReview: true,
        assignmentIds: [],
      };
      cells.set(key, cell);
    }
    if (line.absent) {
      continue;
    }
    const set = distinctByCell.get(key) ?? new Set<string>();
    if (!set.has(line.employeeId)) {
      set.add(line.employeeId);
      distinctByCell.set(key, set);
      cell.filled += 1;
      cell.assignmentIds.push(line.assignmentId);
    }
  }

  for (const cell of cells.values()) {
    cell.pending = Math.max(0, cell.required - cell.filled);
    cell.surplus = Math.max(0, cell.filled - cell.required);
  }

  return Array.from(cells.values()).sort((a, b) =>
    a.operationalDateKey.localeCompare(b.operationalDateKey),
  );
}