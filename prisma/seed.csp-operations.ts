/**
 * Synthetic CSP Operations seed — one **full-scale Pod** (Alpha) matching institutional scale:
 * facility has 8 Pods (Alpha → Fox); seed materializes **Alpha only**: 8 Dayrooms, ~124 Inmates.
 */
import {
  CspAdministrativeAreaType,
  CspDeescalationStatus,
  CspFacilityRole,
  CspHousingTierKind,
  CspInmateRecordStatus,
  CspInmateTemporaryStatusKind,
  PrismaClient,
} from '@prisma/client';
import { config as loadEnv } from 'dotenv';

loadEnv();

const prisma = new PrismaClient();
const FACILITY_CODE = process.env.CSP_OPERATIONS_FACILITY_CODE?.trim() || 'north-ridge-demo';
const SCHEDULE_UNIT_CODE = process.env.CSP_UNIT_CODE?.trim() || 'csp-demo';
const SCHEDULER_EMAIL =
  process.env.CSP_SCHEDULER_EMAIL?.trim() || 'csp.scheduler@example.com';
const OPS_ADMIN_EMAIL =
  process.env.CSP_OPERATIONS_ADMIN_EMAIL?.trim() || SCHEDULER_EMAIL;

/** Full facility roster (not all seeded — documented for UI copy / future expansion). */
export const FACILITY_POD_ROSTER = [
  { code: 'alpha', label: 'Alpha Pod' },
  { code: 'bravo', label: 'Bravo Pod' },
  { code: 'charlie', label: 'Charlie Pod' },
  { code: 'delta', label: 'Delta Pod' },
  { code: 'echo', label: 'Echo Pod' },
  { code: 'foxtrot', label: 'Foxtrot Pod' },
  { code: 'golf', label: 'Golf Pod' },
  { code: 'fox', label: 'Fox Pod' },
] as const;

const SEEDED_POD_CODE = 'alpha';
const DAYROOM_COUNT = 8;
const INMATES_PER_POD = 124;
/** 8 dayrooms × 2 tiers × 8 single cells = 128 beds; 124 occupied (4 vacant). */
const CELLS_PER_TIER = 8;
const CELL_CAPACITY = 1;

const SYNTHETIC_FIRST = [
  'Alex', 'Jordan', 'Casey', 'Riley', 'Taylor', 'Morgan', 'Avery', 'Quinn',
  'Jamie', 'Dakota', 'Skyler', 'Reese', 'Cameron', 'Logan', 'Parker', 'Hayden',
];
const SYNTHETIC_LAST = [
  'Rivera', 'Lee', 'Morgan', 'Nguyen', 'Brooks', 'Diaz', 'Kim', 'Patel',
  'Santos', 'Cooper', 'Reed', 'Bailey', 'Gray', 'Howard', 'Ward', 'Torres',
];

function syntheticInmateRow(index: number) {
  const n = index + 1;
  return {
    institutionalId: `SYN-ALPHA-${String(n).padStart(5, '0')}`,
    firstName: SYNTHETIC_FIRST[index % SYNTHETIC_FIRST.length],
    lastName: SYNTHETIC_LAST[Math.floor(index / SYNTHETIC_FIRST.length) % SYNTHETIC_LAST.length],
  };
}

async function main() {
  console.log('🌱 CSP Operations synthetic seed (Alpha Pod @ institutional scale)...');

  const scheduleUnit = await prisma.cspScheduleUnit.findUnique({
    where: { code: SCHEDULE_UNIT_CODE },
  });

  const facility = await prisma.cspOperationsFacility.upsert({
    where: { code: FACILITY_CODE },
    update: {
      name: 'North Ridge Correctional Center (Synthetic POC)',
      timezone: scheduleUnit?.timezone ?? 'America/Denver',
      scheduleUnitId: scheduleUnit?.id,
    },
    create: {
      code: FACILITY_CODE,
      name: 'North Ridge Correctional Center (Synthetic POC)',
      timezone: scheduleUnit?.timezone ?? 'America/Denver',
      scheduleUnitId: scheduleUnit?.id,
    },
  });

  const adminUser = await prisma.user.findUnique({ where: { email: OPS_ADMIN_EMAIL } });
  if (adminUser) {
    await prisma.cspFacilityMember.upsert({
      where: {
        facilityId_userId: { facilityId: facility.id, userId: adminUser.id },
      },
      update: { role: CspFacilityRole.FACILITY_ADMIN },
      create: {
        facilityId: facility.id,
        userId: adminUser.id,
        role: CspFacilityRole.FACILITY_ADMIN,
      },
    });
    const app = await prisma.app.findUnique({ where: { code: 'CSP_OPERATIONS' } });
    if (app) {
      await prisma.userAppAccess.upsert({
        where: { userId_appId: { userId: adminUser.id, appId: app.id } },
        update: {},
        create: { userId: adminUser.id, appId: app.id },
      });
    }
  }

  await prisma.cspAdministrativeArea.upsert({
    where: { facilityId_code: { facilityId: facility.id, code: 'intake' } },
    update: { label: 'Intake', areaType: CspAdministrativeAreaType.INTAKE },
    create: {
      facilityId: facility.id,
      code: 'intake',
      label: 'Intake',
      areaType: CspAdministrativeAreaType.INTAKE,
      sortOrder: 0,
    },
  });

  // Retire legacy tiny pods from early POC seeds.
  await prisma.cspHousingPod.updateMany({
    where: {
      facilityId: facility.id,
      code: { notIn: [SEEDED_POD_CODE] },
    },
    data: { active: false },
  });

  const podMeta = FACILITY_POD_ROSTER.find((p) => p.code === SEEDED_POD_CODE)!;
  const pod = await prisma.cspHousingPod.upsert({
    where: { facilityId_code: { facilityId: facility.id, code: SEEDED_POD_CODE } },
    update: { label: podMeta.label, sortOrder: 0, active: true },
    create: {
      facilityId: facility.id,
      code: SEEDED_POD_CODE,
      label: podMeta.label,
      sortOrder: 0,
      active: true,
    },
  });

  const cellIds: string[] = [];

  for (let d = 1; d <= DAYROOM_COUNT; d++) {
    const drCode = `dayroom-${d}`;
    const dayroom = await prisma.cspHousingDayroom.upsert({
      where: { podId_code: { podId: pod.id, code: drCode } },
      update: { label: `Dayroom ${d}`, sortOrder: d - 1, active: true },
      create: {
        podId: pod.id,
        code: drCode,
        label: `Dayroom ${d}`,
        sortOrder: d - 1,
        active: true,
      },
    });

    const tiers: Array<{ code: string; label: string; kind: CspHousingTierKind }> = [
      { code: 'lower', label: 'Lower Tier', kind: CspHousingTierKind.LOWER },
      { code: 'upper', label: 'Upper Tier', kind: CspHousingTierKind.UPPER },
    ];

    for (const [ti, tierDef] of tiers.entries()) {
      const tier = await prisma.cspHousingTier.upsert({
        where: { dayroomId_code: { dayroomId: dayroom.id, code: tierDef.code } },
        update: {
          label: tierDef.label,
          tierKind: tierDef.kind,
          sortOrder: ti,
          active: true,
        },
        create: {
          dayroomId: dayroom.id,
          code: tierDef.code,
          label: tierDef.label,
          tierKind: tierDef.kind,
          sortOrder: ti,
          active: true,
        },
      });

      for (let c = 1; c <= CELLS_PER_TIER; c++) {
        const cellCode = `${tierDef.code}-${String(c).padStart(2, '0')}`;
        const cell = await prisma.cspHousingCell.upsert({
          where: { tierId_code: { tierId: tier.id, code: cellCode } },
          update: {
            label: `Cell ${c}`,
            capacity: CELL_CAPACITY,
            active: true,
          },
          create: {
            tierId: tier.id,
            code: cellCode,
            label: `Cell ${c}`,
            capacity: CELL_CAPACITY,
            active: true,
          },
        });
        cellIds.push(cell.id);
      }
    }
  }

  const assignmentStart = new Date('2026-06-01');

  for (let i = 0; i < INMATES_PER_POD; i++) {
    const row = syntheticInmateRow(i);
    const inmate = await prisma.cspInmate.upsert({
      where: {
        facilityId_institutionalId: {
          facilityId: facility.id,
          institutionalId: row.institutionalId,
        },
      },
      update: {
        firstName: row.firstName,
        lastName: row.lastName,
        recordStatus: CspInmateRecordStatus.ACTIVE,
        archivedAt: null,
      },
      create: {
        facilityId: facility.id,
        institutionalId: row.institutionalId,
        firstName: row.firstName,
        lastName: row.lastName,
      },
    });

    const cellId = cellIds[i];
    const existingAssignment = await prisma.cspHousingAssignment.findFirst({
      where: { inmateId: inmate.id, endedAt: null },
    });
    if (cellId && (!existingAssignment || existingAssignment.cellId !== cellId)) {
      if (existingAssignment) {
        await prisma.cspHousingAssignment.update({
          where: { id: existingAssignment.id },
          data: { endedAt: assignmentStart },
        });
      }
      await prisma.cspHousingAssignment.create({
        data: {
          inmateId: inmate.id,
          cellId,
          startedAt: assignmentStart,
          verifiedAt: i % 17 === 0 ? null : new Date(),
          verifiedByUserId: i % 17 === 0 ? null : adminUser?.id,
        },
      });
    }

    const temp = await prisma.cspInmateTemporaryStatus.findFirst({
      where: { inmateId: inmate.id, endedAt: null },
    });
    if (!temp) {
      const offGround = i % 11 === 0 || i % 13 === 0;
      await prisma.cspInmateTemporaryStatus.create({
        data: {
          inmateId: inmate.id,
          statusKind: offGround
            ? CspInmateTemporaryStatusKind.OFF_GROUND
            : CspInmateTemporaryStatusKind.ON_GROUND,
        },
      });
    }
  }

  // Archive inmates outside Alpha synthetic set (old 8-person demo).
  await prisma.cspInmate.updateMany({
    where: {
      facilityId: facility.id,
      institutionalId: { not: { startsWith: 'SYN-ALPHA-' } },
      recordStatus: CspInmateRecordStatus.ACTIVE,
    },
    data: {
      recordStatus: CspInmateRecordStatus.ARCHIVED,
      archivedAt: new Date(),
    },
  });

  const activeCount = await prisma.cspInmate.count({
    where: {
      facilityId: facility.id,
      recordStatus: CspInmateRecordStatus.ACTIVE,
    },
  });
  const onGround = await prisma.cspInmateTemporaryStatus.count({
    where: {
      endedAt: null,
      statusKind: CspInmateTemporaryStatusKind.ON_GROUND,
      inmate: { facilityId: facility.id, recordStatus: CspInmateRecordStatus.ACTIVE },
    },
  });
  const offGround = await prisma.cspInmateTemporaryStatus.count({
    where: {
      endedAt: null,
      statusKind: CspInmateTemporaryStatusKind.OFF_GROUND,
      inmate: { facilityId: facility.id, recordStatus: CspInmateRecordStatus.ACTIVE },
    },
  });
  const unverified = await prisma.cspHousingAssignment.count({
    where: {
      endedAt: null,
      verifiedAt: null,
      inmate: { facilityId: facility.id, recordStatus: CspInmateRecordStatus.ACTIVE },
    },
  });

  const latestSnap = await prisma.cspAccountabilitySnapshot.findFirst({
    where: { facilityId: facility.id },
    orderBy: { capturedAt: 'desc' },
  });
  if (!latestSnap || latestSnap.headcount !== activeCount) {
    await prisma.cspAccountabilitySnapshot.create({
      data: {
        facilityId: facility.id,
        onGround,
        offGround,
        headcount: activeCount,
        unverifiedCount: unverified,
        reconciliationRequired: Math.max(0, onGround + offGround - activeCount),
        source: 'CALCULATED',
        metadata: {
          pod: SEEDED_POD_CODE,
          dayrooms: DAYROOM_COUNT,
          note: 'Synthetic Alpha Pod scale seed',
        },
      },
    });
  }

  const inmateForRequest = await prisma.cspInmate.findFirst({
    where: {
      facilityId: facility.id,
      institutionalId: 'SYN-ALPHA-00042',
    },
  });
  if (inmateForRequest && adminUser) {
    const existingReq = await prisma.cspDeescalationRequest.findFirst({
      where: { facilityId: facility.id, publicId: 'DS-00001' },
    });
    if (!existingReq) {
      const req = await prisma.cspDeescalationRequest.create({
        data: {
          facilityId: facility.id,
          publicId: 'DS-00001',
          inmateId: inmateForRequest.id,
          status: CspDeescalationStatus.WAITING,
          requestedByUserId: adminUser.id,
          createdShiftCode: '1st',
          responsibleTeamLabel: 'Day Shift',
          administrativeNote: 'Synthetic waiting-list demo request.',
        },
      });
      await prisma.cspDeescalationRequestEvent.create({
        data: {
          requestId: req.id,
          toStatus: CspDeescalationStatus.REQUESTED,
          actorUserId: adminUser.id,
        },
      });
      await prisma.cspDeescalationRequestEvent.create({
        data: {
          requestId: req.id,
          fromStatus: CspDeescalationStatus.REQUESTED,
          toStatus: CspDeescalationStatus.WAITING,
          actorUserId: adminUser.id,
        },
      });
    }
  }

  if (adminUser) {
    const porterPositions = [
      {
        code: 'SYN-DINING-01',
        label: 'Dining Hall Porter (Synthetic)',
        description: 'Fictional voluntary dining support assignment.',
        maxActiveAssignments: 2,
      },
      {
        code: 'SYN-LAUNDRY-01',
        label: 'Laundry Porter (Synthetic)',
        description: 'Fictional laundry area assignment.',
        maxActiveAssignments: 1,
      },
      {
        code: 'SYN-REC-01',
        label: 'Recreation Porter (Synthetic)',
        description: 'Vacant-slot demo position.',
        maxActiveAssignments: 1,
      },
    ];
    const positionIds: Record<string, string> = {};
    for (const p of porterPositions) {
      const row = await prisma.cspPorterPosition.upsert({
        where: { facilityId_code: { facilityId: facility.id, code: p.code } },
        update: {
          label: p.label,
          description: p.description,
          maxActiveAssignments: p.maxActiveAssignments,
          active: true,
        },
        create: {
          facilityId: facility.id,
          code: p.code,
          label: p.label,
          description: p.description,
          maxActiveAssignments: p.maxActiveAssignments,
        },
      });
      positionIds[p.code] = row.id;
    }

    const sampleInmates = await prisma.cspInmate.findMany({
      where: { facilityId: facility.id },
      orderBy: { institutionalId: 'asc' },
      take: 6,
    });

    const cal = await prisma.cspPorterWorkCalendar.upsert({
      where: { id: `${facility.id}-porter-cal` },
      update: {
        label: 'Standard Week (Synthetic)',
        timezone: facility.timezone,
        configuredWorkdays: [1, 2, 3, 4, 5],
        active: true,
      },
      create: {
        id: `${facility.id}-porter-cal`,
        facilityId: facility.id,
        label: 'Standard Week (Synthetic)',
        timezone: facility.timezone,
        configuredWorkdays: [1, 2, 3, 4, 5],
      },
    });

    const holidayDate = new Date('2026-12-25T12:00:00.000Z');
    await prisma.cspPorterCalendarException.upsert({
      where: {
        calendarId_date: { calendarId: cal.id, date: holidayDate },
      },
      update: {
        exceptionType: 'HOLIDAY',
        reason: 'Synthetic year-end holiday (informational only).',
      },
      create: {
        calendarId: cal.id,
        date: holidayDate,
        exceptionType: 'HOLIDAY',
        reason: 'Synthetic year-end holiday (informational only).',
        createdByUserId: adminUser.id,
      },
    });

    await prisma.cspPorterAssignmentEvent.deleteMany({
      where: { assignment: { facilityId: facility.id } },
    });
    await prisma.cspPorterAssignment.deleteMany({
      where: { facilityId: facility.id },
    });

    const confirmedAt = new Date('2026-11-01T15:00:00.000Z');
    const [i1, i2, i3, i4, i5] = sampleInmates;
    if (i1 && i2 && i3 && i4 && i5) {
      const dining = positionIds['SYN-DINING-01'];
      const laundry = positionIds['SYN-LAUNDRY-01'];

      const activeDining = await prisma.cspPorterAssignment.create({
        data: {
          facilityId: facility.id,
          positionId: dining,
          inmateId: i1.id,
          voluntaryParticipationConfirmedAt: confirmedAt,
          administrativeNote: 'Synthetic active dining porter.',
          assignedByUserId: adminUser.id,
        },
      });
      await prisma.cspPorterAssignmentEvent.create({
        data: {
          assignmentId: activeDining.id,
          eventType: 'ASSIGNED',
          newStatus: 'ACTIVE',
          actorUserId: adminUser.id,
        },
      });

      await prisma.cspPorterAssignment.create({
        data: {
          facilityId: facility.id,
          positionId: dining,
          inmateId: i2.id,
          voluntaryParticipationConfirmedAt: confirmedAt,
          assignedByUserId: adminUser.id,
        },
      });

      const withdrawn = await prisma.cspPorterAssignment.create({
        data: {
          facilityId: facility.id,
          positionId: laundry,
          inmateId: i3.id,
          status: 'WITHDRAWN',
          voluntaryParticipationConfirmedAt: confirmedAt,
          assignedAt: new Date('2026-09-01T12:00:00.000Z'),
          endedAt: new Date('2026-10-15T12:00:00.000Z'),
          endReason: 'Voluntary withdrawal (synthetic).',
          assignedByUserId: adminUser.id,
          endedByUserId: adminUser.id,
        },
      });
      await prisma.cspPorterAssignmentEvent.createMany({
        data: [
          {
            assignmentId: withdrawn.id,
            eventType: 'ASSIGNED',
            newStatus: 'ACTIVE',
            actorUserId: adminUser.id,
            occurredAt: new Date('2026-09-01T12:00:00.000Z'),
          },
          {
            assignmentId: withdrawn.id,
            eventType: 'VOLUNTARY_WITHDRAWAL',
            previousStatus: 'ACTIVE',
            newStatus: 'WITHDRAWN',
            actorUserId: adminUser.id,
            reason: 'Voluntary withdrawal (synthetic).',
            occurredAt: new Date('2026-10-15T12:00:00.000Z'),
          },
        ],
      });

      const completed = await prisma.cspPorterAssignment.create({
        data: {
          facilityId: facility.id,
          positionId: laundry,
          inmateId: i4.id,
          status: 'COMPLETED',
          voluntaryParticipationConfirmedAt: confirmedAt,
          assignedAt: new Date('2026-08-01T12:00:00.000Z'),
          endedAt: new Date('2026-10-20T12:00:00.000Z'),
          endReason: 'Replacement recorded (synthetic).',
          assignedByUserId: adminUser.id,
          endedByUserId: adminUser.id,
        },
      });
      const replacement = await prisma.cspPorterAssignment.create({
        data: {
          facilityId: facility.id,
          positionId: laundry,
          inmateId: i5.id,
          voluntaryParticipationConfirmedAt: confirmedAt,
          replacesAssignmentId: completed.id,
          assignedByUserId: adminUser.id,
        },
      });
      await prisma.cspPorterAssignmentEvent.createMany({
        data: [
          {
            assignmentId: completed.id,
            eventType: 'ASSIGNED',
            newStatus: 'ACTIVE',
            actorUserId: adminUser.id,
            occurredAt: new Date('2026-08-01T12:00:00.000Z'),
          },
          {
            assignmentId: completed.id,
            eventType: 'REPLACEMENT_RECORDED',
            previousStatus: 'ACTIVE',
            newStatus: 'COMPLETED',
            actorUserId: adminUser.id,
            reason: 'Replacement recorded (synthetic).',
            occurredAt: new Date('2026-10-20T12:00:00.000Z'),
          },
          {
            assignmentId: replacement.id,
            eventType: 'ASSIGNED',
            newStatus: 'ACTIVE',
            actorUserId: adminUser.id,
          },
        ],
      });
    }

    console.log('   ✅ Porter positions, calendar, and synthetic assignments seeded');
  }

  await prisma.cspDisplayProfile.upsert({
    where: { facilityId_code: { facilityId: facility.id, code: 'lobby-tv' } },
    update: {
      name: 'Lobby Television (Synthetic)',
      timezone: facility.timezone,
      refreshSeconds: 30,
    },
    create: {
      facilityId: facility.id,
      code: 'lobby-tv',
      name: 'Lobby Television (Synthetic)',
      timezone: facility.timezone,
      refreshSeconds: 30,
    },
  });

  const vacantCells = cellIds.length - INMATES_PER_POD;
  console.log(`   ✅ Facility ${FACILITY_CODE}`);
  console.log(
    `   ✅ Pod "${podMeta.label}": ${DAYROOM_COUNT} Dayrooms, ${INMATES_PER_POD} Inmates, ${cellIds.length} cells (${vacantCells} vacant)`,
  );
  console.log(
    `   ℹ️  Full facility roster (not seeded): ${FACILITY_POD_ROSTER.map((p) => p.label).join(', ')}`,
  );
  console.log(`   👤 CSP_OPERATIONS + FACILITY_ADMIN: ${OPS_ADMIN_EMAIL}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());