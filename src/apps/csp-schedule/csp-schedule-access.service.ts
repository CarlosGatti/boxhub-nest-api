import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CspScheduleUnitRole } from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';

export type CspAccessContext = {
  unitId: string;
  unitCode: string;
  timezone: string;
  allowAdjacentShifts: boolean;
  role: CspScheduleUnitRole;
  employeeId: string | null;
  userId: number;
};

@Injectable()
export class CspScheduleAccessService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveAccess(userId: number, unitCode: string): Promise<CspAccessContext> {
    const unit = await this.prisma.cspScheduleUnit.findUnique({
      where: { code: unitCode },
    });
    if (!unit) {
      throw new NotFoundException(`Schedule unit not found: ${unitCode}`);
    }
    const member = await this.prisma.cspScheduleUnitMember.findUnique({
      where: { unitId_userId: { unitId: unit.id, userId } },
    });
    if (!member) {
      throw new ForbiddenException('No access to this schedule unit');
    }
    return {
      unitId: unit.id,
      unitCode: unit.code,
      timezone: unit.timezone,
      allowAdjacentShifts: unit.allowAdjacentShifts,
      role: member.role,
      employeeId: member.employeeId,
      userId,
    };
  }

  assertCanEdit(access: CspAccessContext): void {
    if (
      access.role !== CspScheduleUnitRole.UNIT_ADMIN &&
      access.role !== CspScheduleUnitRole.SCHEDULER
    ) {
      throw new ForbiddenException('Scheduler permission required');
    }
  }

  assertCanViewDraft(access: CspAccessContext): void {
    if (access.role === CspScheduleUnitRole.EMPLOYEE) {
      throw new ForbiddenException('Employees cannot view draft schedules');
    }
  }

  assertCanViewRoster(access: CspAccessContext): void {
    if (
      access.role === CspScheduleUnitRole.EMPLOYEE ||
      access.role === CspScheduleUnitRole.VIEWER
    ) {
      throw new ForbiddenException('Not authorized for roster editing views');
    }
    this.assertCanEdit(access);
  }

  filterEmployeeIdForSelf(
    access: CspAccessContext,
    requestedEmployeeId?: string | null,
  ): string | undefined {
    if (
      access.role === CspScheduleUnitRole.EMPLOYEE &&
      access.employeeId
    ) {
      if (requestedEmployeeId && requestedEmployeeId !== access.employeeId) {
        throw new ForbiddenException('Cannot view another employee schedule');
      }
      return access.employeeId;
    }
    return requestedEmployeeId ?? undefined;
  }
}