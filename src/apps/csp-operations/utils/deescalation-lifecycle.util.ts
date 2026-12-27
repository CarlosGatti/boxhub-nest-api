import { CspDeescalationStatus } from '@prisma/client';

const TRANSITIONS: Record<
  CspDeescalationStatus,
  readonly CspDeescalationStatus[]
> = {
  REQUESTED: ['PENDING_REVIEW', 'WAITING', 'CANCELLED', 'REFERRED'],
  PENDING_REVIEW: ['WAITING', 'APPROVED', 'CANCELLED', 'REFERRED'],
  WAITING: ['APPROVED', 'IN_PROGRESS', 'CANCELLED', 'REFERRED'],
  APPROVED: ['IN_PROGRESS', 'CANCELLED', 'REFERRED'],
  IN_PROGRESS: ['PENDING_HANDOFF', 'COMPLETED', 'CANCELLED', 'REFERRED'],
  PENDING_HANDOFF: ['IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'REFERRED'],
  COMPLETED: [],
  CANCELLED: [],
  REFERRED: [],
};

export function assertDeescalationTransition(
  from: CspDeescalationStatus,
  to: CspDeescalationStatus,
): void {
  if (from === to) {
    return;
  }
  const allowed = TRANSITIONS[from] ?? [];
  if (!allowed.includes(to)) {
    throw new Error(`Invalid transition ${from} → ${to}`);
  }
}

export function isTerminalDeescalationStatus(
  status: CspDeescalationStatus,
): boolean {
  return (
    status === 'COMPLETED' ||
    status === 'CANCELLED' ||
    status === 'REFERRED'
  );
}