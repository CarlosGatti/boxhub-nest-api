import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { CspOperationsAuditService } from '../csp-operations-audit.service';
import { CspFacilityAccessService } from '../csp-facility-access.service';
import { CspFacilityScopeInput } from '../dto/csp-operations.inputs';
import { CspUpsertPorterPositionInput } from './dto/porter.inputs';

@Injectable()
export class PortersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: CspFacilityAccessService,
    private readonly audit: CspOperationsAuditService,
  ) {}

  async positions(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterRead(ctx);
    const rows = await this.prisma.cspPorterPosition.findMany({
      where: { facilityId: ctx.facilityId },
      orderBy: { code: 'asc' },
    });
    const counts = await this.prisma.cspPorterAssignment.groupBy({
      by: ['positionId'],
      where: { facilityId: ctx.facilityId, status: 'ACTIVE' },
      _count: { _all: true },
    });
    const byPos = new Map(counts.map((c) => [c.positionId, c._count._all]));
    return rows.map((p) => {
      const active = byPos.get(p.id) ?? 0;
      return {
        id: p.id,
        code: p.code,
        label: p.label,
        description: p.description,
        maxActiveAssignments: p.maxActiveAssignments,
        active: p.active,
        activeAssignmentCount: active,
        vacantSlots: Math.max(0, p.maxActiveAssignments - active),
      };
    });
  }

  async upsertPosition(userId: number, input: CspUpsertPorterPositionInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterPositionsWrite(ctx);
    if (input.administrativeAreaId) {
      const area = await this.prisma.cspAdministrativeArea.findFirst({
        where: { id: input.administrativeAreaId, facilityId: ctx.facilityId },
      });
      if (!area) throw new NotFoundException('Administrative area not found');
    }
    const row = input.id
      ? await this.prisma.cspPorterPosition.update({
          where: { id: input.id },
          data: {
            code: input.code,
            label: input.label,
            description: input.description,
            administrativeAreaId: input.administrativeAreaId,
            ...(input.maxActiveAssignments != null
              ? { maxActiveAssignments: input.maxActiveAssignments }
              : {}),
            ...(input.active != null ? { active: input.active } : {}),
          },
        })
      : await this.prisma.cspPorterPosition.create({
          data: {
            facilityId: ctx.facilityId,
            code: input.code,
            label: input.label,
            description: input.description,
            administrativeAreaId: input.administrativeAreaId,
            maxActiveAssignments: input.maxActiveAssignments ?? 1,
            active: input.active ?? true,
          },
        });
    await this.audit.log(ctx.facilityId, userId, 'PORTER_POSITION_UPSERT', {
      positionId: row.id,
    });
    const active = await this.prisma.cspPorterAssignment.count({
      where: { positionId: row.id, status: 'ACTIVE' },
    });
    return {
      id: row.id,
      code: row.code,
      label: row.label,
      description: row.description,
      maxActiveAssignments: row.maxActiveAssignments,
      active: row.active,
      activeAssignmentCount: active,
      vacantSlots: Math.max(0, row.maxActiveAssignments - active),
    };
  }

  async metrics(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterRead(ctx);
    const [
      activeAssignments,
      voluntaryWithdrawals,
      disqualifications,
      completedAssignments,
      historicalAssignments,
      positions,
      calendarExceptionCount,
    ] = await Promise.all([
      this.prisma.cspPorterAssignment.count({
        where: { facilityId: ctx.facilityId, status: 'ACTIVE' },
      }),
      this.prisma.cspPorterAssignment.count({
        where: { facilityId: ctx.facilityId, status: 'WITHDRAWN' },
      }),
      this.prisma.cspPorterAssignment.count({
        where: { facilityId: ctx.facilityId, status: 'DISQUALIFIED' },
      }),
      this.prisma.cspPorterAssignment.count({
        where: { facilityId: ctx.facilityId, status: 'COMPLETED' },
      }),
      this.prisma.cspPorterAssignment.count({
        where: {
          facilityId: ctx.facilityId,
          status: { not: 'ACTIVE' },
        },
      }),
      this.prisma.cspPorterPosition.findMany({
        where: { facilityId: ctx.facilityId, active: true },
      }),
      this.prisma.cspPorterCalendarException.count({
        where: { calendar: { facilityId: ctx.facilityId } },
      }),
    ]);
    const activeByPos = await this.prisma.cspPorterAssignment.groupBy({
      by: ['positionId'],
      where: { facilityId: ctx.facilityId, status: 'ACTIVE' },
      _count: { _all: true },
    });
    const map = new Map(activeByPos.map((x) => [x.positionId, x._count._all]));
    let vacantPositionSlots = 0;
    for (const p of positions) {
      vacantPositionSlots += Math.max(
        0,
        p.maxActiveAssignments - (map.get(p.id) ?? 0),
      );
    }
    return {
      activeAssignments,
      vacantPositionSlots,
      historicalAssignments,
      voluntaryWithdrawals,
      disqualifications,
      completedAssignments,
      calendarExceptionCount,
    };
  }
}