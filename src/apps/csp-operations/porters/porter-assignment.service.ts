import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CspPorterAssignmentEventType,
  CspPorterAssignmentStatus,
  Prisma,
} from '@prisma/client';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { CspOperationsAuditService } from '../csp-operations-audit.service';
import {
  CspFacilityAccessService,
  FacilityAccessContext,
} from '../csp-facility-access.service';
import { assignmentDurationDays } from '../utils/housing-duration.util';
import {
  CspCreatePorterAssignmentInput,
  CspEndPorterAssignmentInput,
  CspPorterAssignmentScopeInput,
  CspPorterAssignmentsQueryInput,
  CspReplacePorterAssignmentInput,
} from './dto/porter.inputs';
import { CspPorterAssignmentView } from './types/porter.types';
import { assertPorterEndTransition } from './utils/porter-lifecycle.util';

function eventTypeForEnd(
  status: CspPorterAssignmentStatus,
): CspPorterAssignmentEventType {
  switch (status) {
    case 'WITHDRAWN':
      return 'VOLUNTARY_WITHDRAWAL';
    case 'DISQUALIFIED':
      return 'ADMINISTRATIVE_DISQUALIFICATION';
    case 'COMPLETED':
      return 'ASSIGNMENT_COMPLETED';
    case 'CANCELLED':
      return 'ASSIGNMENT_CANCELLED';
    default:
      throw new BadRequestException('Invalid end status');
  }
}

@Injectable()
export class PorterAssignmentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: CspFacilityAccessService,
    private readonly audit: CspOperationsAuditService,
  ) {}

  async list(userId: number, input: CspPorterAssignmentsQueryInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterRead(ctx);
    const where: Prisma.CspPorterAssignmentWhereInput = {
      facilityId: ctx.facilityId,
    };
    if (input.positionId) where.positionId = input.positionId;
    if (input.inmateId) where.inmateId = input.inmateId;
    if (input.statuses?.length) {
      where.status = {
        in: input.statuses as unknown as CspPorterAssignmentStatus[],
      };
    }
    if (input.search?.trim()) {
      const q = input.search.trim();
      where.OR = [
        { inmate: { institutionalId: { contains: q, mode: 'insensitive' } } },
        { position: { code: { contains: q, mode: 'insensitive' } } },
      ];
    }
    const [total, rows] = await this.prisma.$transaction([
      this.prisma.cspPorterAssignment.count({ where }),
      this.prisma.cspPorterAssignment.findMany({
        where,
        skip: input.skip,
        take: input.take,
        orderBy: { assignedAt: 'desc' },
        include: {
          position: true,
          inmate: true,
          events: { orderBy: { occurredAt: 'asc' } },
        },
      }),
    ]);
    return {
      total,
      skip: input.skip,
      take: input.take,
      items: rows.map((r) => this.mapRow(r)),
    };
  }

  async one(userId: number, input: CspPorterAssignmentScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterRead(ctx);
    const row = await this.loadAssignment(input.assignmentId, ctx.facilityId);
    return this.mapRow(row);
  }

  async history(userId: number, input: CspPorterAssignmentsQueryInput) {
    const historical: CspPorterAssignmentStatus[] = [
      'WITHDRAWN',
      'COMPLETED',
      'DISQUALIFIED',
      'CANCELLED',
    ];
    return this.list(userId, {
      ...input,
      statuses: (input.statuses ?? historical) as CspPorterAssignmentsQueryInput['statuses'],
    });
  }

  async create(userId: number, input: CspCreatePorterAssignmentInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterAssignmentWrite(ctx);
    await this.assertPositionCapacity(ctx, input.positionId);
    await this.assertInmateFacility(ctx, input.inmateId);
    const existingActive = await this.prisma.cspPorterAssignment.findFirst({
      where: { inmateId: input.inmateId, status: 'ACTIVE' },
    });
    if (existingActive) {
      throw new ConflictException('Inmate already has an active porter assignment');
    }
    const row = await this.prisma.$transaction(async (tx) => {
      const created = await tx.cspPorterAssignment.create({
        data: {
          facilityId: ctx.facilityId,
          positionId: input.positionId,
          inmateId: input.inmateId,
          voluntaryParticipationConfirmedAt: input.voluntaryParticipationConfirmedAt,
          administrativeNote: input.administrativeNote,
          assignedByUserId: userId,
        },
      });
      await tx.cspPorterAssignmentEvent.create({
        data: {
          assignmentId: created.id,
          eventType: 'ASSIGNED',
          newStatus: 'ACTIVE',
          actorUserId: userId,
          administrativeNote: input.administrativeNote,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'PORTER_ASSIGN',
        { assignmentId: created.id },
        tx,
      );
      return created;
    });
    return this.mapRow(await this.loadAssignment(row.id, ctx.facilityId));
  }

  async end(userId: number, input: CspEndPorterAssignmentInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterAssignmentWrite(ctx);
    return this.prisma.$transaction(async (tx) => {
      const cur = await tx.cspPorterAssignment.findFirst({
        where: { id: input.assignmentId, facilityId: ctx.facilityId },
      });
      if (!cur) throw new NotFoundException('Assignment not found');
      if (cur.lockVersion !== input.expectedLockVersion) {
        throw new ConflictException('LOCK_VERSION_MISMATCH');
      }
      try {
        assertPorterEndTransition(
          cur.status,
          input.endStatus as unknown as CspPorterAssignmentStatus,
        );
      } catch {
        throw new BadRequestException(
          `Cannot end assignment from ${cur.status} to ${input.endStatus}`,
        );
      }
      const updated = await tx.cspPorterAssignment.update({
        where: { id: cur.id },
        data: {
          status: input.endStatus as unknown as CspPorterAssignmentStatus,
          endedAt: new Date(),
          endedByUserId: userId,
          endReason: input.reason,
          administrativeNote: input.administrativeNote ?? cur.administrativeNote,
          lockVersion: { increment: 1 },
        },
      });
      await tx.cspPorterAssignmentEvent.create({
        data: {
          assignmentId: cur.id,
          eventType: eventTypeForEnd(
            input.endStatus as unknown as CspPorterAssignmentStatus,
          ),
          previousStatus: cur.status,
          newStatus: input.endStatus as unknown as CspPorterAssignmentStatus,
          actorUserId: userId,
          reason: input.reason,
          administrativeNote: input.administrativeNote,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'PORTER_END',
        { assignmentId: cur.id, endStatus: input.endStatus },
        tx,
      );
      return this.mapRow(
        await this.loadAssignment(updated.id, ctx.facilityId, tx),
      );
    });
  }

  async replace(userId: number, input: CspReplacePorterAssignmentInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterAssignmentWrite(ctx);
    await this.assertInmateFacility(ctx, input.replacementInmateId);
    const replacementActive = await this.prisma.cspPorterAssignment.findFirst({
      where: { inmateId: input.replacementInmateId, status: 'ACTIVE' },
    });
    if (replacementActive) {
      throw new ConflictException('Replacement inmate already has active assignment');
    }
    return this.prisma.$transaction(async (tx) => {
      const cur = await tx.cspPorterAssignment.findFirst({
        where: { id: input.assignmentId, facilityId: ctx.facilityId },
      });
      if (!cur || cur.status !== 'ACTIVE') {
        throw new BadRequestException('Active assignment required for replacement');
      }
      if (cur.lockVersion !== input.expectedLockVersion) {
        throw new ConflictException('LOCK_VERSION_MISMATCH');
      }
      const ended = await tx.cspPorterAssignment.update({
        where: { id: cur.id },
        data: {
          status: 'COMPLETED',
          endedAt: new Date(),
          endedByUserId: userId,
          endReason: input.reason,
          lockVersion: { increment: 1 },
        },
      });
      await tx.cspPorterAssignmentEvent.create({
        data: {
          assignmentId: cur.id,
          eventType: 'REPLACEMENT_RECORDED',
          previousStatus: 'ACTIVE',
          newStatus: 'COMPLETED',
          actorUserId: userId,
          reason: input.reason,
        },
      });
      const created = await tx.cspPorterAssignment.create({
        data: {
          facilityId: ctx.facilityId,
          positionId: cur.positionId,
          inmateId: input.replacementInmateId,
          voluntaryParticipationConfirmedAt: input.voluntaryParticipationConfirmedAt,
          administrativeNote: input.administrativeNote,
          assignedByUserId: userId,
          replacesAssignmentId: cur.id,
        },
      });
      await tx.cspPorterAssignmentEvent.create({
        data: {
          assignmentId: created.id,
          eventType: 'ASSIGNED',
          newStatus: 'ACTIVE',
          actorUserId: userId,
        },
      });
      await tx.cspPorterAssignmentEvent.create({
        data: {
          assignmentId: created.id,
          eventType: 'REPLACEMENT_RECORDED',
          previousStatus: null,
          newStatus: 'ACTIVE',
          actorUserId: userId,
          reason: input.reason,
          administrativeNote: input.administrativeNote,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'PORTER_REPLACE',
        { from: cur.id, to: created.id },
        tx,
      );
      return this.mapRow(await this.loadAssignment(created.id, ctx.facilityId, tx));
    });
  }

  private async assertPositionCapacity(
    ctx: FacilityAccessContext,
    positionId: string,
  ) {
    const position = await this.prisma.cspPorterPosition.findFirst({
      where: { id: positionId, facilityId: ctx.facilityId, active: true },
    });
    if (!position) throw new NotFoundException('Position not found');
    const active = await this.prisma.cspPorterAssignment.count({
      where: { positionId, status: 'ACTIVE' },
    });
    if (active >= position.maxActiveAssignments) {
      throw new ConflictException('Position has no vacant assignment slots');
    }
  }

  private async assertInmateFacility(
    ctx: FacilityAccessContext,
    inmateId: string,
  ) {
    const inmate = await this.prisma.cspInmate.findFirst({
      where: { id: inmateId, facilityId: ctx.facilityId, recordStatus: 'ACTIVE' },
    });
    if (!inmate) throw new NotFoundException('Inmate not found');
  }

  private async loadAssignment(
    id: string,
    facilityId: string,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx ?? this.prisma;
    const row = await client.cspPorterAssignment.findFirst({
      where: { id, facilityId },
      include: {
        position: true,
        inmate: true,
        events: { orderBy: { occurredAt: 'asc' } },
      },
    });
    if (!row) throw new NotFoundException('Assignment not found');
    return row;
  }

  private mapRow(
    r: Prisma.CspPorterAssignmentGetPayload<{
      include: { position: true; inmate: true; events: true };
    }>,
  ): CspPorterAssignmentView {
    return {
      id: r.id,
      positionId: r.positionId,
      positionCode: r.position.code,
      positionLabel: r.position.label,
      inmateId: r.inmateId,
      inmateInstitutionalId: r.inmate.institutionalId,
      inmateDisplayName: `${r.inmate.lastName}, ${r.inmate.firstName}`,
      status: r.status,
      lockVersion: r.lockVersion,
      voluntaryParticipationConfirmedAt: r.voluntaryParticipationConfirmedAt,
      assignedAt: r.assignedAt,
      endedAt: r.endedAt,
      endReason: r.endReason,
      administrativeNote: r.administrativeNote,
      replacesAssignmentId: r.replacesAssignmentId,
      durationDays: assignmentDurationDays(r.assignedAt, r.endedAt),
      events: r.events.map((e) => ({
        id: e.id,
        eventType: e.eventType,
        previousStatus: e.previousStatus,
        newStatus: e.newStatus,
        occurredAt: e.occurredAt,
        reason: e.reason,
        administrativeNote: e.administrativeNote,
      })),
    } as CspPorterAssignmentView;
  }
}