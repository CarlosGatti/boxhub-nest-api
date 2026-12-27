import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CspDeescalationStatus,
  CspFacilityRole,
  CspInmateRecordStatus,
  Prisma,
} from '@prisma/client';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { PrismaService } from '../../core/prisma/prisma.service';
import {
  CspFacilityAccessService,
  FacilityAccessContext,
} from './csp-facility-access.service';
import { CspOperationsAuditService } from './csp-operations-audit.service';
import {
  CspAcknowledgeShiftHandoffInput,
  CspAssignInmateHousingInput,
  CspCreateDeescalationRequestInput,
  CspCreateDisplaySessionInput,
  CspDeescalationRequestsQueryInput,
  CspFacilityScopeInput,
  CspInmatesQueryInput,
  CspRecordAccountabilitySnapshotInput,
  CspRevokeDisplaySessionInput,
  CspSetInmateTemporaryStatusInput,
  CspTransitionDeescalationRequestInput,
  CspUpsertDisplayProfileInput,
  CspUpsertInmateInput,
} from './dto/csp-operations.inputs';
import { assertDeescalationTransition } from './utils/deescalation-lifecycle.util';
import { assignmentDurationDays } from './utils/housing-duration.util';
import { buildAccountabilityTotals } from './utils/accountability-summary.util';
import {
  generateDisplaySessionToken,
  hashDisplaySessionToken,
} from './utils/display-token.util';

dayjs.extend(utc);
dayjs.extend(timezone);

const OPEN_DEESCALATION: CspDeescalationStatus[] = [
  'REQUESTED',
  'PENDING_REVIEW',
  'WAITING',
  'APPROVED',
  'IN_PROGRESS',
  'PENDING_HANDOFF',
];

@Injectable()
export class CspOperationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: CspFacilityAccessService,
    private readonly audit: CspOperationsAuditService,
  ) {}

  async cspOperationsContext(userId: number, facilityCode: string) {
    const ctx = await this.access.resolveAccess(userId, facilityCode);
    const facility = await this.prisma.cspOperationsFacility.findUnique({
      where: { id: ctx.facilityId },
      include: { scheduleUnit: true },
    });
    return {
      facilityCode: ctx.facilityCode,
      facilityName: facility!.name,
      timezone: ctx.timezone,
      role: ctx.role,
      canManageHousing: this.canHousingWrite(ctx.role),
      canViewHousing: true,
      canManageDeescalation: this.canDeescalationWrite(ctx.role),
      canManageDisplay: this.canDisplayManage(ctx.role),
      canViewPorters: this.canPorterRead(ctx.role),
      canManagePorterPositions: this.canPorterPositionsWrite(ctx.role),
      canManagePorterAssignments: this.canPorterAssignmentWrite(ctx.role),
      canManagePorterCalendar: this.canPorterCalendarWrite(ctx.role),
      scheduleUnitCode: facility!.scheduleUnit?.code ?? null,
    };
  }

  async cspHousingDashboard(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingRead(ctx);
    const pods = await this.loadPodTree(ctx.facilityId);
    const openDeescalationCount = await this.openDeescalationCount(ctx.facilityId);
    return {
      facilityCode: ctx.facilityCode,
      pods,
      lastUpdatedAt: new Date(),
      openDeescalationCount,
    };
  }

  async cspInmates(userId: number, input: CspInmatesQueryInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingRead(ctx);
    const where: Prisma.CspInmateWhereInput = {
      facilityId: ctx.facilityId,
      recordStatus: input.recordStatus ?? undefined,
    };
    if (input.search?.trim()) {
      const q = input.search.trim();
      where.OR = [
        { institutionalId: { contains: q, mode: 'insensitive' } },
        { firstName: { contains: q, mode: 'insensitive' } },
        { lastName: { contains: q, mode: 'insensitive' } },
      ];
    }
    const [total, rows] = await this.prisma.$transaction([
      this.prisma.cspInmate.count({ where }),
      this.prisma.cspInmate.findMany({
        where,
        skip: input.skip,
        take: input.take,
        orderBy: { institutionalId: 'asc' },
        include: {
          assignments: {
            where: { endedAt: null },
            include: {
              cell: {
                include: {
                  tier: {
                    include: {
                      dayroom: { include: { pod: true } },
                    },
                  },
                },
              },
            },
          },
          temporaryStatus: {
            where: { endedAt: null },
            orderBy: { effectiveAt: 'desc' },
            take: 1,
          },
        },
      }),
    ]);
    return {
      total,
      skip: input.skip,
      take: input.take,
      items: rows.map((r) => this.mapInmate(r)),
    };
  }

  async cspUpsertInmate(userId: number, input: CspUpsertInmateInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingWrite(ctx);
    const data = {
      institutionalId: input.institutionalId.trim(),
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      recordStatus: input.recordStatus ?? CspInmateRecordStatus.ACTIVE,
    };
    let row;
    if (input.id) {
      const existing = await this.prisma.cspInmate.findFirst({
        where: { id: input.id, facilityId: ctx.facilityId },
      });
      if (!existing) {
        throw new NotFoundException('Inmate not found');
      }
      row = await this.prisma.cspInmate.update({
        where: { id: input.id },
        data,
      });
    } else {
      row = await this.prisma.cspInmate.create({
        data: { facilityId: ctx.facilityId, ...data },
      });
    }
    await this.audit.log(ctx.facilityId, userId, 'INMATE_UPSERT', {
      inmateId: row.id,
    });
    return this.mapInmate(
      await this.prisma.cspInmate.findUniqueOrThrow({
        where: { id: row.id },
        include: {
          assignments: {
            where: { endedAt: null },
            include: {
              cell: {
                include: {
                  tier: { include: { dayroom: { include: { pod: true } } } },
                },
              },
            },
          },
          temporaryStatus: {
            where: { endedAt: null },
            orderBy: { effectiveAt: 'desc' },
            take: 1,
          },
        },
      }),
    );
  }

  async cspAssignInmateHousing(userId: number, input: CspAssignInmateHousingInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingWrite(ctx);
    const inmate = await this.prisma.cspInmate.findFirst({
      where: { id: input.inmateId, facilityId: ctx.facilityId },
    });
    if (!inmate) {
      throw new NotFoundException('Inmate not found');
    }
    const cell = await this.prisma.cspHousingCell.findFirst({
      where: {
        id: input.cellId,
        tier: { dayroom: { pod: { facilityId: ctx.facilityId } } },
      },
    });
    if (!cell) {
      throw new NotFoundException('Cell not found');
    }
    await this.prisma.$transaction(async (tx) => {
      await tx.cspHousingAssignment.updateMany({
        where: { inmateId: input.inmateId, endedAt: null },
        data: { endedAt: input.startedAt },
      });
      await tx.cspHousingAssignment.create({
        data: {
          inmateId: input.inmateId,
          cellId: input.cellId,
          startedAt: input.startedAt,
          note: input.note,
          verifiedAt: new Date(),
          verifiedByUserId: userId,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'HOUSING_ASSIGN',
        { inmateId: input.inmateId, cellId: input.cellId },
        tx,
      );
    });
    return this.cspInmates(userId, {
      facilityCode: input.facilityCode,
      skip: 0,
      take: 1,
      search: inmate.institutionalId,
    }).then((r) => r.items[0]);
  }

  async cspSetInmateTemporaryStatus(
    userId: number,
    input: CspSetInmateTemporaryStatusInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingWrite(ctx);
    const inmate = await this.prisma.cspInmate.findFirst({
      where: { id: input.inmateId, facilityId: ctx.facilityId },
    });
    if (!inmate) {
      throw new NotFoundException('Inmate not found');
    }
    await this.prisma.$transaction(async (tx) => {
      await tx.cspInmateTemporaryStatus.updateMany({
        where: { inmateId: input.inmateId, endedAt: null },
        data: { endedAt: new Date() },
      });
      await tx.cspInmateTemporaryStatus.create({
        data: {
          inmateId: input.inmateId,
          statusKind: input.statusKind,
          note: input.note,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'TEMP_STATUS',
        { inmateId: input.inmateId, statusKind: input.statusKind },
        tx,
      );
    });
    return this.cspInmates(userId, {
      facilityCode: input.facilityCode,
      skip: 0,
      take: 1,
      search: inmate.institutionalId,
    }).then((r) => r.items[0]);
  }

  async cspAccountabilitySummary(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingRead(ctx);
    return this.buildSummary(ctx.facilityId);
  }

  async cspRecordAccountabilitySnapshot(
    userId: number,
    input: CspRecordAccountabilitySnapshotInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertHousingWrite(ctx);
    const active = await this.prisma.cspInmate.count({
      where: {
        facilityId: ctx.facilityId,
        recordStatus: CspInmateRecordStatus.ACTIVE,
      },
    });
    const row = await this.prisma.cspAccountabilitySnapshot.create({
      data: {
        facilityId: ctx.facilityId,
        onGround: input.onGround,
        offGround: input.offGround,
        headcount: active,
        unverifiedCount: await this.unverifiedAssignmentCount(ctx.facilityId),
        reconciliationRequired: Math.max(
          0,
          input.onGround + input.offGround - active,
        ),
        source: 'MANUAL',
      },
    });
    await this.audit.log(ctx.facilityId, userId, 'ACCOUNTABILITY_SNAPSHOT', {
      id: row.id,
    });
    return this.buildSummary(ctx.facilityId);
  }

  async cspDeescalationRequests(
    userId: number,
    input: CspDeescalationRequestsQueryInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDeescalationRead(ctx);
    const where: Prisma.CspDeescalationRequestWhereInput = {
      facilityId: ctx.facilityId,
    };
    if (input.statuses?.length) {
      where.status = { in: input.statuses };
    }
    if (input.search?.trim()) {
      const q = input.search.trim();
      where.OR = [
        { publicId: { contains: q, mode: 'insensitive' } },
        { inmate: { institutionalId: { contains: q, mode: 'insensitive' } } },
      ];
    }
    const [total, rows] = await this.prisma.$transaction([
      this.prisma.cspDeescalationRequest.count({ where }),
      this.prisma.cspDeescalationRequest.findMany({
        where,
        skip: input.skip,
        take: input.take,
        orderBy: { requestedAt: 'asc' },
        include: {
          inmate: true,
          events: { orderBy: { occurredAt: 'asc' } },
        },
      }),
    ]);
    return {
      total,
      skip: input.skip,
      take: input.take,
      items: rows.map((r) => this.mapDeescalation(r)),
    };
  }

  async cspDeescalationMetrics(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDeescalationRead(ctx);
    const [total, pending, completed, pendingHandoff] =
      await this.prisma.$transaction([
        this.prisma.cspDeescalationRequest.count({
          where: { facilityId: ctx.facilityId },
        }),
        this.prisma.cspDeescalationRequest.count({
          where: {
            facilityId: ctx.facilityId,
            status: { in: OPEN_DEESCALATION },
          },
        }),
        this.prisma.cspDeescalationRequest.count({
          where: { facilityId: ctx.facilityId, status: 'COMPLETED' },
        }),
        this.prisma.cspDeescalationRequest.count({
          where: { facilityId: ctx.facilityId, status: 'PENDING_HANDOFF' },
        }),
      ]);
    return { total, pending, completed, pendingHandoff };
  }

  async cspCreateDeescalationRequest(
    userId: number,
    input: CspCreateDeescalationRequestInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDeescalationWrite(ctx);
    const inmate = await this.prisma.cspInmate.findFirst({
      where: { id: input.inmateId, facilityId: ctx.facilityId },
    });
    if (!inmate) {
      throw new NotFoundException('Inmate not found');
    }
    const shiftCode =
      input.createdShiftCode ??
      (await this.resolveCurrentShiftCode(ctx));
    const publicId = await this.nextPublicId(ctx.facilityId);
    const row = await this.prisma.$transaction(async (tx) => {
      const req = await tx.cspDeescalationRequest.create({
        data: {
          facilityId: ctx.facilityId,
          publicId,
          inmateId: input.inmateId,
          status: 'REQUESTED',
          requestedByUserId: userId,
          administrativeNote: input.administrativeNote,
          createdShiftCode: shiftCode,
          responsibleTeamLabel: input.createdShiftCode ? undefined : shiftCode,
        },
      });
      await tx.cspDeescalationRequestEvent.create({
        data: {
          requestId: req.id,
          fromStatus: null,
          toStatus: 'REQUESTED',
          actorUserId: userId,
          note: input.administrativeNote,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'DEESCALATION_CREATE',
        { requestId: req.id },
        tx,
      );
      return req;
    });
    return this.mapDeescalation(
      await this.prisma.cspDeescalationRequest.findUniqueOrThrow({
        where: { id: row.id },
        include: { inmate: true, events: { orderBy: { occurredAt: 'asc' } } },
      }),
    );
  }

  async cspTransitionDeescalationRequest(
    userId: number,
    input: CspTransitionDeescalationRequestInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDeescalationWrite(ctx);
    return this.prisma.$transaction(async (tx) => {
      const req = await tx.cspDeescalationRequest.findFirst({
        where: { id: input.requestId, facilityId: ctx.facilityId },
      });
      if (!req) {
        throw new NotFoundException('Request not found');
      }
      if (req.lockVersion !== input.expectedLockVersion) {
        throw new ConflictException('LOCK_VERSION_MISMATCH');
      }
      try {
        assertDeescalationTransition(req.status, input.toStatus);
      } catch {
        throw new BadRequestException(
          `Invalid status transition ${req.status} → ${input.toStatus}`,
        );
      }
      const updated = await tx.cspDeescalationRequest.update({
        where: { id: req.id },
        data: {
          status: input.toStatus,
          lockVersion: { increment: 1 },
          assignedTeamLabel: input.assignedTeamLabel ?? req.assignedTeamLabel,
          reviewedAt:
            input.toStatus === 'PENDING_REVIEW' || input.toStatus === 'APPROVED'
              ? new Date()
              : req.reviewedAt,
          completedAt:
            input.toStatus === 'COMPLETED' ? new Date() : req.completedAt,
        },
      });
      await tx.cspDeescalationRequestEvent.create({
        data: {
          requestId: req.id,
          fromStatus: req.status,
          toStatus: input.toStatus,
          actorUserId: userId,
          note: input.note,
        },
      });
      await this.audit.log(
        ctx.facilityId,
        userId,
        'DEESCALATION_TRANSITION',
        { requestId: req.id, to: input.toStatus },
        tx,
      );
      return this.mapDeescalation({
        ...updated,
        inmate: await tx.cspInmate.findUniqueOrThrow({
          where: { id: updated.inmateId },
        }),
        events: await tx.cspDeescalationRequestEvent.findMany({
          where: { requestId: req.id },
          orderBy: { occurredAt: 'asc' },
        }),
      });
    });
  }

  async cspAcknowledgeShiftHandoff(
    userId: number,
    input: CspAcknowledgeShiftHandoffInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDeescalationWrite(ctx);
    await this.prisma.$transaction(async (tx) => {
      const handoff = await tx.cspShiftHandoff.findFirst({
        where: { id: input.handoffId, facilityId: ctx.facilityId },
      });
      let handoffId = handoff?.id;
      if (!handoffId) {
        const created = await tx.cspShiftHandoff.create({
          data: {
            facilityId: ctx.facilityId,
            fromShiftCode: input.fromShiftCode ?? 'unknown',
            toShiftCode: input.toShiftCode ?? 'unknown',
            note: input.note,
          },
        });
        handoffId = created.id;
      } else if (handoff) {
        await tx.cspShiftHandoff.update({
          where: { id: handoffId },
          data: {
            acknowledgedByUserId: userId,
            acknowledgedAt: new Date(),
            note: input.note ?? handoff.note,
          },
        });
      }
      for (const requestId of input.requestIds) {
        await tx.cspShiftHandoffRequest.upsert({
          where: {
            handoffId_requestId: { handoffId: handoffId!, requestId },
          },
          create: { handoffId: handoffId!, requestId },
          update: {},
        });
        const req = await tx.cspDeescalationRequest.findUnique({
          where: { id: requestId },
        });
        if (req && req.status === 'PENDING_HANDOFF') {
          assertDeescalationTransition(req.status, 'IN_PROGRESS');
          await tx.cspDeescalationRequest.update({
            where: { id: requestId },
            data: {
              status: 'IN_PROGRESS',
              lockVersion: { increment: 1 },
            },
          });
          await tx.cspDeescalationRequestEvent.create({
            data: {
              requestId,
              fromStatus: 'PENDING_HANDOFF',
              toStatus: 'IN_PROGRESS',
              actorUserId: userId,
              note: 'Shift handoff acknowledged',
            },
          });
        }
      }
      await this.audit.log(
        ctx.facilityId,
        userId,
        'SHIFT_HANDOFF_ACK',
        { handoffId, requestIds: input.requestIds },
        tx,
      );
    });
    return true;
  }

  async cspDisplayProfiles(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDisplayManage(ctx);
    return this.prisma.cspDisplayProfile.findMany({
      where: { facilityId: ctx.facilityId },
      orderBy: { code: 'asc' },
    });
  }

  async cspUpsertDisplayProfile(
    userId: number,
    input: CspUpsertDisplayProfileInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDisplayManage(ctx);
    const data = {
      code: input.code,
      name: input.name,
      theme: input.theme,
      timezone: input.timezone ?? ctx.timezone,
      refreshSeconds: input.refreshSeconds,
      privacyMode: input.privacyMode,
      active: input.active,
    };
    if (input.id) {
      return this.prisma.cspDisplayProfile.update({
        where: { id: input.id },
        data,
      });
    }
    return this.prisma.cspDisplayProfile.create({
      data: {
        facilityId: ctx.facilityId,
        code: input.code,
        name: input.name,
        theme: input.theme ?? 'DARK',
        timezone: input.timezone ?? ctx.timezone,
        refreshSeconds: input.refreshSeconds ?? 30,
        privacyMode: input.privacyMode ?? 'AGGREGATE_ONLY',
        active: input.active ?? true,
      },
    });
  }

  async cspCreateDisplaySession(
    userId: number,
    input: CspCreateDisplaySessionInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDisplayManage(ctx);
    const profile = await this.prisma.cspDisplayProfile.findFirst({
      where: {
        facilityId: ctx.facilityId,
        code: input.profileCode,
        active: true,
      },
    });
    if (!profile) {
      throw new NotFoundException('Display profile not found');
    }
    const token = generateDisplaySessionToken();
    const ttl = input.ttlSeconds ?? 8 * 3600;
    const expiresAt = new Date(Date.now() + ttl * 1000);
    const session = await this.prisma.cspDisplaySession.create({
      data: {
        profileId: profile.id,
        tokenHash: hashDisplaySessionToken(token),
        expiresAt,
      },
    });
    await this.audit.log(ctx.facilityId, userId, 'DISPLAY_SESSION_CREATE', {
      sessionId: session.id,
      profileCode: profile.code,
    });
    return {
      sessionId: session.id,
      sessionToken: token,
      expiresAt,
    };
  }

  async cspRevokeDisplaySession(
    userId: number,
    input: CspRevokeDisplaySessionInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertDisplayManage(ctx);
    const session = await this.prisma.cspDisplaySession.findFirst({
      where: {
        id: input.sessionId,
        profile: { facilityId: ctx.facilityId },
      },
    });
    if (!session) {
      throw new NotFoundException('Session not found');
    }
    await this.prisma.cspDisplaySession.update({
      where: { id: session.id },
      data: { revokedAt: new Date() },
    });
    return true;
  }

  /** Session-token authorized board (no JWT). */
  async cspDisplayBoard(sessionToken: string) {
    const hash = hashDisplaySessionToken(sessionToken);
    const session = await this.prisma.cspDisplaySession.findUnique({
      where: { tokenHash: hash },
      include: { profile: { include: { facility: true } } },
    });
    if (!session || session.revokedAt) {
      throw new ForbiddenException('Display session invalid');
    }
    if (session.expiresAt < new Date()) {
      throw new ForbiddenException('Display session expired');
    }
    const profile = session.profile;
    if (!profile.active) {
      throw new ForbiddenException('Display profile inactive');
    }
    const facilityId = profile.facilityId;
    const summary = await this.buildSummary(facilityId);
    const openDeescalationCount = await this.openDeescalationCount(facilityId);
    const waitingListCount = await this.prisma.cspDeescalationRequest.count({
      where: { facilityId, status: 'WAITING' },
    });
    const now = new Date();
    const stale =
      !!session.lastSyncAt &&
      now.getTime() - session.lastSyncAt.getTime() > profile.refreshSeconds * 3 * 1000;
    await this.prisma.cspDisplaySession.update({
      where: { id: session.id },
      data: { lastSyncAt: now },
    });
    return {
      facilityName: profile.facility.name,
      timezone: profile.timezone,
      refreshSeconds: profile.refreshSeconds,
      accountability: summary,
      openDeescalationCount,
      waitingListCount,
      serverTime: now,
      lastSyncAt: now,
      stale,
      connectionOk: true,
    };
  }

  private async buildSummary(facilityId: string) {
    const latest = await this.prisma.cspAccountabilitySnapshot.findFirst({
      where: { facilityId },
      orderBy: { capturedAt: 'desc' },
    });
    if (latest) {
      return {
        onGround: latest.onGround,
        offGround: latest.offGround,
        headcount: latest.headcount,
        unverifiedCount: latest.unverifiedCount,
        reconciliationRequired: latest.reconciliationRequired,
        snapshotCapturedAt: latest.capturedAt,
        snapshotSource: latest.source,
      };
    }
    const active = await this.prisma.cspInmate.count({
      where: { facilityId, recordStatus: CspInmateRecordStatus.ACTIVE },
    });
    const [onGroundTemp, offGroundTemp, unverified] = await Promise.all([
      this.prisma.cspInmateTemporaryStatus.count({
        where: {
          endedAt: null,
          statusKind: 'ON_GROUND',
          inmate: { facilityId, recordStatus: CspInmateRecordStatus.ACTIVE },
        },
      }),
      this.prisma.cspInmateTemporaryStatus.count({
        where: {
          endedAt: null,
          statusKind: 'OFF_GROUND',
          inmate: { facilityId, recordStatus: CspInmateRecordStatus.ACTIVE },
        },
      }),
      this.unverifiedAssignmentCount(facilityId),
    ]);
    const totals = buildAccountabilityTotals({
      activeInmates: active,
      onGroundTemp,
      offGroundTemp,
      unverifiedAssignments: unverified,
    });
    return {
      ...totals,
      snapshotCapturedAt: null,
      snapshotSource: null,
    };
  }

  private async loadPodTree(facilityId: string) {
    const pods = await this.prisma.cspHousingPod.findMany({
      where: { facilityId, active: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        dayrooms: {
          where: { active: true },
          orderBy: { sortOrder: 'asc' },
          include: {
            tiers: {
              where: { active: true },
              orderBy: { sortOrder: 'asc' },
              include: {
                cells: {
                  where: { active: true },
                  include: {
                    assignments: { where: { endedAt: null } },
                  },
                },
              },
            },
          },
        },
      },
    });
    return pods.map((p) => ({
      id: p.id,
      code: p.code,
      label: p.label,
      dayrooms: p.dayrooms.map((d) => ({
        id: d.id,
        code: d.code,
        label: d.label,
        tiers: d.tiers.map((t) => ({
          id: t.id,
          code: t.code,
          label: t.label,
          tierKind: t.tierKind,
          cells: t.cells.map((c) => ({
            id: c.id,
            code: c.code,
            label: c.label,
            capacity: c.capacity,
            occupied: c.assignments.length,
          })),
        })),
      })),
    }));
  }

  private mapInmate(
    r: Prisma.CspInmateGetPayload<{
      include: {
        assignments: {
          include: {
            cell: {
              include: {
                tier: { include: { dayroom: { include: { pod: true } } } };
              };
            };
          };
        };
        temporaryStatus: true;
      };
    }>,
  ) {
    const cur = r.assignments[0];
    const temp = r.temporaryStatus[0];
    return {
      id: r.id,
      institutionalId: r.institutionalId,
      firstName: r.firstName,
      lastName: r.lastName,
      recordStatus: r.recordStatus,
      currentTemporaryStatus: temp?.statusKind ?? null,
      currentAssignment: cur
        ? {
            id: cur.id,
            cellCode: cur.cell.code,
            podLabel: cur.cell.tier.dayroom.pod.label,
            startedAt: cur.startedAt,
            endedAt: cur.endedAt,
            durationDays: assignmentDurationDays(cur.startedAt, cur.endedAt),
            verifiedAt: cur.verifiedAt,
          }
        : null,
    };
  }

  private mapDeescalation(
    r: Prisma.CspDeescalationRequestGetPayload<{
      include: { inmate: true; events: true };
    }>,
  ) {
    const ageHours =
      (Date.now() - r.requestedAt.getTime()) / (1000 * 60 * 60);
    return {
      id: r.id,
      publicId: r.publicId,
      status: r.status,
      lockVersion: r.lockVersion,
      requestedAt: r.requestedAt,
      assignedTeamLabel: r.assignedTeamLabel,
      administrativeNote: r.administrativeNote,
      createdShiftCode: r.createdShiftCode,
      inmateId: r.inmateId,
      inmateInstitutionalId: r.inmate.institutionalId,
      inmateDisplayName: `${r.inmate.lastName}, ${r.inmate.firstName}`,
      ageHours,
      events: r.events.map((e) => ({
        id: e.id,
        fromStatus: e.fromStatus,
        toStatus: e.toStatus,
        occurredAt: e.occurredAt,
        note: e.note,
      })),
    };
  }

  private async openDeescalationCount(facilityId: string) {
    return this.prisma.cspDeescalationRequest.count({
      where: {
        facilityId,
        status: { in: OPEN_DEESCALATION },
      },
    });
  }

  private async unverifiedAssignmentCount(facilityId: string) {
    return this.prisma.cspHousingAssignment.count({
      where: {
        endedAt: null,
        verifiedAt: null,
        inmate: { facilityId, recordStatus: CspInmateRecordStatus.ACTIVE },
      },
    });
  }

  private async nextPublicId(facilityId: string) {
    const count = await this.prisma.cspDeescalationRequest.count({
      where: { facilityId },
    });
    return `DS-${String(count + 1).padStart(5, '0')}`;
  }

  private async resolveCurrentShiftCode(ctx: FacilityAccessContext) {
    if (!ctx.scheduleUnitId) {
      return null;
    }
    const templates = await this.prisma.cspScheduleShiftTemplate.findMany({
      where: { unitId: ctx.scheduleUnitId },
      orderBy: { sortOrder: 'asc' },
    });
    const now = dayjs().tz(ctx.timezone);
    const minutes = now.hour() * 60 + now.minute();
    for (const t of templates) {
      const [sh, sm] = t.startTimeLocal.split(':').map(Number);
      const [eh, em] = t.endTimeLocal.split(':').map(Number);
      let start = sh * 60 + sm;
      let end = eh * 60 + em;
      if (t.crossesMidnight && end <= start) {
        if (minutes >= start || minutes < end) {
          return t.code;
        }
      } else if (minutes >= start && minutes < end) {
        return t.code;
      }
    }
    return templates[0]?.code ?? null;
  }

  private canHousingWrite(role: CspFacilityRole) {
    return (
      role === CspFacilityRole.FACILITY_ADMIN ||
      role === CspFacilityRole.HOUSING_ADMIN
    );
  }

  private canDeescalationWrite(role: CspFacilityRole) {
    return (
      role === CspFacilityRole.FACILITY_ADMIN ||
      role === CspFacilityRole.DEESCALATION_COORDINATOR
    );
  }

  private canDisplayManage(role: CspFacilityRole) {
    return (
      role === CspFacilityRole.FACILITY_ADMIN ||
      role === CspFacilityRole.DISPLAY_OPERATOR
    );
  }

  private canPorterRead(role: CspFacilityRole) {
    return (
      role === CspFacilityRole.FACILITY_ADMIN ||
      role === CspFacilityRole.PORTER_COORDINATOR ||
      role === CspFacilityRole.PORTER_VIEWER
    );
  }

  private canPorterPositionsWrite(role: CspFacilityRole) {
    return (
      role === CspFacilityRole.FACILITY_ADMIN ||
      role === CspFacilityRole.PORTER_COORDINATOR
    );
  }

  private canPorterAssignmentWrite(role: CspFacilityRole) {
    return this.canPorterPositionsWrite(role);
  }

  private canPorterCalendarWrite(role: CspFacilityRole) {
    return this.canPorterPositionsWrite(role);
  }
}