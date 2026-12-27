import { CspPorterAssignmentStatus } from '@prisma/client';

const END_STATUSES: CspPorterAssignmentStatus[] = [
  'WITHDRAWN',
  'COMPLETED',
  'DISQUALIFIED',
  'CANCELLED',
];

export function assertPorterEndTransition(
  from: CspPorterAssignmentStatus,
  to: CspPorterAssignmentStatus,
): void {
  if (from !== 'ACTIVE') {
    throw new Error(`Cannot end assignment in status ${from}`);
  }
  if (!END_STATUSES.includes(to)) {
    throw new Error(`Invalid end status ${to}`);
  }
}

export function isActivePorterStatus(status: CspPorterAssignmentStatus): boolean {
  return status === 'ACTIVE';
}