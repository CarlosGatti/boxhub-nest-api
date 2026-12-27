import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CspFacilityRole, CspPorterAssignmentStatus } from '@prisma/client';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { CspOperationsAuditService } from '../csp-operations-audit.service';
import { CspFacilityAccessService } from '../csp-facility-access.service';
import { PorterAssignmentService } from './porter-assignment.service';

const accessCtx = {
  facilityId: 'fac-1',
  facilityCode: 'north-ridge-demo',
  timezone: 'America/Denver',
  scheduleUnitId: null,
  role: CspFacilityRole.FACILITY_ADMIN,
  userId: 1,
};

describe('PorterAssignmentService', () => {
  let service: PorterAssignmentService;
  let prisma: {
    cspPorterAssignment: {
      findFirst: jest.Mock;
      count: jest.Mock;
      create: jest.Mock;
    };
    cspPorterPosition: { findFirst: jest.Mock };
    cspInmate: { findFirst: jest.Mock };
    $transaction: jest.Mock;
  };
  let access: { resolveAccess: jest.Mock; assertPorterAssignmentWrite: jest.Mock };
  let audit: { log: jest.Mock };

  beforeEach(async () => {
    prisma = {
      cspPorterAssignment: {
        findFirst: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
      },
      cspPorterPosition: { findFirst: jest.fn() },
      cspInmate: { findFirst: jest.fn() },
      $transaction: jest.fn((fn) =>
        fn({
          cspPorterAssignment: {
            findFirst: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
          },
          cspPorterAssignmentEvent: { create: jest.fn() },
        }),
      ),
    };
    access = {
      resolveAccess: jest.fn().mockResolvedValue(accessCtx),
      assertPorterAssignmentWrite: jest.fn(),
    };
    audit = { log: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PorterAssignmentService,
        { provide: PrismaService, useValue: prisma },
        { provide: CspFacilityAccessService, useValue: access },
        { provide: CspOperationsAuditService, useValue: audit },
      ],
    }).compile();

    service = module.get(PorterAssignmentService);
  });

  it('rejects duplicate active assignment for same inmate', async () => {
    prisma.cspPorterPosition.findFirst.mockResolvedValue({
      id: 'pos-1',
      maxActiveAssignments: 2,
    });
    prisma.cspInmate.findFirst.mockResolvedValue({ id: 'inm-1' });
    prisma.cspPorterAssignment.count.mockResolvedValue(0);
    prisma.cspPorterAssignment.findFirst.mockResolvedValue({ id: 'existing' });

    await expect(
      service.create(1, {
        facilityCode: 'north-ridge-demo',
        positionId: 'pos-1',
        inmateId: 'inm-1',
        voluntaryParticipationConfirmedAt: new Date(),
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('rejects lock version mismatch on end', async () => {
    const tx = {
      cspPorterAssignment: {
        findFirst: jest.fn().mockResolvedValue({
          id: 'a1',
          status: 'ACTIVE',
          lockVersion: 2,
          administrativeNote: null,
        }),
        update: jest.fn(),
      },
      cspPorterAssignmentEvent: { create: jest.fn() },
    };
    prisma.$transaction.mockImplementation((fn) => fn(tx));

    await expect(
      service.end(1, {
        facilityCode: 'north-ridge-demo',
        assignmentId: 'a1',
        endStatus: CspPorterAssignmentStatus.WITHDRAWN as never,
        reason: 'Synthetic withdrawal',
        expectedLockVersion: 1,
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});