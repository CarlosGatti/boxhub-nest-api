import { ConflictException } from '@nestjs/common';
import { DataAuditService } from './services/data-audit.service';
import { ProfileNormalizerService } from './services/profile-normalizer.service';
import { SchemaAnalysisService } from './services/schema-analysis.service';
import { ContentInsightsService } from './services/content-insights.service';
import { fictionalPublicProfiles } from './fixtures/fictional-profiles.fixture';

jest.mock('../../../core/services/create-log', () => ({
  createLog: jest.fn().mockResolvedValue(undefined),
}));

describe('DataAuditService orchestration (mocked)', () => {
  const prisma = {
    dataAuditRun: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    dataAuditSnapshot: {
      create: jest.fn(),
      findFirst: jest.fn(),
    },
    dataAuditProfile: {
      create: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
      findUnique: jest.fn(),
    },
    dataAuditFinding: {
      create: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
      update: jest.fn(),
    },
    dataAuditSchemaField: {
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
  };

  const publicApi = {
    baseUrl: 'https://re-quest.com/api/v1',
    getAgentTypes: jest.fn().mockResolvedValue({
      endpoint: '/agent-types',
      status: 200,
      durationMs: 10,
      data: { success: true, data: [] },
    }),
    fetchAllAgents: jest.fn().mockResolvedValue({
      profiles: fictionalPublicProfiles,
      requests: [{ endpoint: '/agents?page=1', status: 200, durationMs: 12, data: {} }],
    }),
  };

  const service = new DataAuditService(
    prisma as any,
    publicApi as any,
    new ProfileNormalizerService(),
    new SchemaAnalysisService(),
    new ContentInsightsService(),
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('prevents concurrent audit runs', async () => {
    prisma.dataAuditRun.findFirst.mockResolvedValue({ id: 1, status: 'RUNNING' });
    await expect(service.startAudit(7)).rejects.toBeInstanceOf(ConflictException);
  });

  it('starts an audit when none are active', async () => {
    prisma.dataAuditRun.findFirst.mockResolvedValue(null);
    prisma.dataAuditRun.create.mockResolvedValue({
      id: 9,
      status: 'PENDING',
      source: 'REQUEST_PUBLIC_API',
    });
    prisma.dataAuditRun.update.mockResolvedValue({});
    prisma.dataAuditSnapshot.create.mockResolvedValue({});
    prisma.dataAuditProfile.create.mockImplementation(async ({ data }: any) => ({
      id: Math.floor(Math.random() * 10000),
      ...data,
    }));
    prisma.dataAuditFinding.create.mockResolvedValue({});
    prisma.dataAuditSchemaField.create.mockResolvedValue({});

    const run = await service.startAudit(7);
    expect(run.id).toBe(9);
    expect(prisma.dataAuditRun.create).toHaveBeenCalled();

    // Allow fire-and-forget executeRun to settle
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(publicApi.fetchAllAgents).toHaveBeenCalled();
  });

  it('lists profiles without rawPayload fields', async () => {
    prisma.dataAuditRun.findFirst.mockResolvedValue({ id: 3 });
    prisma.dataAuditProfile.findMany.mockResolvedValue([
      {
        id: 1,
        auditRunId: 3,
        sourceProfileId: 'agent-1001',
        slug: 'alex',
        displayName: 'Alex Rivera',
        agentType: 'Agent',
        agencyName: 'Peak',
        yearsInBusiness: 5,
        yearsInArea: null,
        contractsCompleted: 12,
        states: ['CO'],
        cities: ['Denver'],
        clientSpecializations: [],
        propertyTypes: [],
        isVerified: true,
        isPublic: true,
        isProfileComplete: true,
        profileCompleteness: 90,
        hasEmail: false,
        hasPhone: false,
        hasDocumentReferences: false,
        documentReferenceCount: 0,
        normalizedPayload: { secret: true },
        _count: { findings: 0 },
        findings: [],
      },
    ]);
    prisma.dataAuditProfile.count.mockResolvedValue(1);

    const result = await service.listProfiles({});
    expect(result.items[0]).not.toHaveProperty('normalizedPayload');
    expect(result.items[0]).not.toHaveProperty('rawPayload');
    expect(result.total).toBe(1);
  });

  it('updates finding status for reviewers', async () => {
    prisma.dataAuditFinding.update.mockResolvedValue({
      id: 5,
      status: 'REVIEWED',
    });
    const updated = await service.updateFindingStatus(5, 'REVIEWED', 7, 'looks fine');
    expect(updated.status).toBe('REVIEWED');
    expect(prisma.dataAuditFinding.update).toHaveBeenCalled();
  });
});
