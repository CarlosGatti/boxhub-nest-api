import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { LogAction, Prisma } from '@prisma/client';
import { PrismaService } from '../../../../core/prisma/prisma.service';
import { createLog } from '../../../../core/services/create-log';
import { runDiscrepancyRules } from '../rules/discrepancy.rules';
import { runExposureRules } from '../rules/exposure.rules';
import { hashPayload } from '../utils/hash.util';
import { sanitizeForDisplay } from '../utils/masking.util';
import {
  FINDING_SEVERITY_COLORS,
  FINDING_SEVERITY_GUIDE,
  humanizeLabel,
} from '../utils/display.util';
import { extractAvatarFromNormalizedPayload } from '../utils/avatar.util';
import { buildGeoMapPayload } from '../utils/geo-map.util';
import { ContentInsightsService } from './content-insights.service';
import { ProfileNormalizerService } from './profile-normalizer.service';
import { RequestPublicApiService } from './request-public-api.service';
import { SchemaAnalysisService } from './schema-analysis.service';

@Injectable()
export class DataAuditService {
  private readonly logger = new Logger(DataAuditService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly publicApi: RequestPublicApiService,
    private readonly normalizer: ProfileNormalizerService,
    private readonly schemaAnalysis: SchemaAnalysisService,
    private readonly contentInsights: ContentInsightsService,
  ) {}

  async listRuns(take = 20) {
    const runs = await this.prisma.dataAuditRun.findMany({
      orderBy: { createdAt: 'desc' },
      take: Math.min(take, 100),
      select: {
        id: true,
        status: true,
        source: true,
        sourceBaseUrl: true,
        startedAt: true,
        completedAt: true,
        failedAt: true,
        requestedByUserId: true,
        requestCount: true,
        profileCount: true,
        agentCount: true,
        lenderCount: true,
        newProfileCount: true,
        changedProfileCount: true,
        removedProfileCount: true,
        discrepancyCount: true,
        exposureFindingCount: true,
        schemaFieldCount: true,
        errorMessage: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    const userIds = [
      ...new Set(
        runs
          .map((run) => run.requestedByUserId)
          .filter((id): id is number => typeof id === 'number'),
      ),
    ];
    const users =
      userIds.length > 0
        ? await this.prisma.user.findMany({
            where: { id: { in: userIds } },
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          })
        : [];
    const userMap = new Map(users.map((user) => [user.id, user]));

    return runs.map((run) => {
      const user = run.requestedByUserId
        ? userMap.get(run.requestedByUserId)
        : null;
      const requestedByName = user
        ? [user.firstName, user.lastName].filter(Boolean).join(' ').trim() ||
          user.email
        : null;
      return {
        ...run,
        requestedByName,
        requestedByEmail: user?.email ?? null,
      };
    });
  }

  async getRun(id: number) {
    const run = await this.prisma.dataAuditRun.findUnique({ where: { id } });
    if (!run) throw new NotFoundException('Audit run not found');
    return run;
  }

  async getOverview() {
    const latest = await this.prisma.dataAuditRun.findFirst({
      where: { status: 'COMPLETED' },
      orderBy: { completedAt: 'desc' },
    });
    const running = await this.prisma.dataAuditRun.findFirst({
      where: { status: { in: ['PENDING', 'RUNNING'] } },
      orderBy: { createdAt: 'desc' },
    });
    return {
      lastSuccessfulAuditAt: latest?.completedAt ?? null,
      currentStatus: running?.status ?? latest?.status ?? null,
      currentRunId: running?.id ?? latest?.id ?? null,
      overviewMetrics: latest?.overviewMetrics ?? null,
      contentInsights: latest?.contentInsights ?? null,
      latestRun: latest,
    };
  }

  async listProfiles(input: {
    auditRunId?: number;
    search?: string;
    agentType?: string;
    isVerified?: boolean;
    isPublic?: boolean;
    isProfileComplete?: boolean;
    hasEmail?: boolean;
    hasPhone?: boolean;
    hasDocumentReferences?: boolean;
    skip?: number;
    take?: number;
  }) {
    const auditRunId = input.auditRunId ?? (await this.latestCompletedRunId());
    if (!auditRunId) return { items: [], total: 0, auditRunId: null };

    const where: Prisma.DataAuditProfileWhereInput = {
      auditRunId,
      ...(input.agentType ? { agentType: input.agentType } : {}),
      ...(input.isVerified != null ? { isVerified: input.isVerified } : {}),
      ...(input.isPublic != null ? { isPublic: input.isPublic } : {}),
      ...(input.isProfileComplete != null
        ? { isProfileComplete: input.isProfileComplete }
        : {}),
      ...(input.hasEmail != null ? { hasEmail: input.hasEmail } : {}),
      ...(input.hasPhone != null ? { hasPhone: input.hasPhone } : {}),
      ...(input.hasDocumentReferences != null
        ? { hasDocumentReferences: input.hasDocumentReferences }
        : {}),
      ...(input.search
        ? {
            OR: [
              { displayName: { contains: input.search, mode: 'insensitive' } },
              { slug: { contains: input.search, mode: 'insensitive' } },
              { agencyName: { contains: input.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      this.prisma.dataAuditProfile.findMany({
        where,
        orderBy: { id: 'asc' },
        skip: input.skip ?? 0,
        take: Math.min(input.take ?? 25, 100),
        include: {
          _count: { select: { findings: true } },
          findings: {
            select: { severity: true },
            take: 20,
          },
        },
      }),
      this.prisma.dataAuditProfile.count({ where }),
    ]);

    const severityRank: Record<string, number> = {
      CRITICAL: 5,
      HIGH: 4,
      MEDIUM: 3,
      LOW: 2,
      INFO: 1,
    };

    return {
      auditRunId,
      total,
      items: items.map((item) => {
        const highestSeverity =
          item.findings
            .map((f) => f.severity)
            .sort(
              (a, b) => (severityRank[b] ?? 0) - (severityRank[a] ?? 0),
            )[0] ?? null;
        return {
          id: item.id,
          auditRunId: item.auditRunId,
          sourceProfileId: item.sourceProfileId,
          slug: item.slug,
          displayName: item.displayName,
          ...extractAvatarFromNormalizedPayload(item.normalizedPayload),
          agentType: item.agentType,
          agencyName: item.agencyName,
          yearsInBusiness: item.yearsInBusiness,
          yearsInArea: item.yearsInArea,
          contractsCompleted: item.contractsCompleted,
          states: item.states,
          cities: item.cities,
          clientSpecializations: item.clientSpecializations,
          propertyTypes: item.propertyTypes,
          isVerified: item.isVerified,
          isPublic: item.isPublic,
          isProfileComplete: item.isProfileComplete,
          profileCompleteness: item.profileCompleteness,
          hasEmail: item.hasEmail,
          hasPhone: item.hasPhone,
          hasDocumentReferences: item.hasDocumentReferences,
          documentReferenceCount: item.documentReferenceCount,
          findingCount: item._count.findings,
          highestSeverity,
        };
      }),
    };
  }

  async getProfile(id: number, includeRaw = false) {
    const profile = await this.prisma.dataAuditProfile.findUnique({
      where: { id },
      include: { findings: { orderBy: { id: 'desc' } } },
    });
    if (!profile) throw new NotFoundException('Profile not found');

    let rawMasked: unknown = null;
    if (includeRaw) {
      const snap = await this.prisma.dataAuditSnapshot.findFirst({
        where: {
          auditRunId: profile.auditRunId,
          sourceRecordId: profile.sourceProfileId,
          sourceRecordType: 'AGENT_PROFILE',
        },
        orderBy: { id: 'desc' },
      });
      rawMasked = snap ? sanitizeForDisplay(snap.rawPayload) : null;
    }

    return {
      ...profile,
      displayName:
        profile.displayName ??
        ([profile.firstName, profile.lastName].filter(Boolean).join(' ') ||
          null),
      ...extractAvatarFromNormalizedPayload(profile.normalizedPayload),
      rawMasked,
    };
  }

  async listFindings(input: {
    auditRunId?: number;
    category?: string;
    severity?: string;
    status?: string;
    ruleCode?: string;
    exposureOnly?: boolean;
    skip?: number;
    take?: number;
  }) {
    const auditRunId = input.auditRunId ?? (await this.latestCompletedRunId());
    if (!auditRunId) return { items: [], total: 0, auditRunId: null };
    const where: Prisma.DataAuditFindingWhereInput = {
      auditRunId,
      ...(input.category
        ? {
            category:
              input.category as Prisma.EnumDataAuditFindingCategoryFilter['equals'],
          }
        : {}),
      ...(input.severity
        ? {
            severity:
              input.severity as Prisma.EnumDataAuditFindingSeverityFilter['equals'],
          }
        : {}),
      ...(input.status
        ? {
            status:
              input.status as Prisma.EnumDataAuditFindingStatusFilter['equals'],
          }
        : {}),
      ...(input.ruleCode ? { ruleCode: input.ruleCode } : {}),
      ...(input.exposureOnly
        ? {
            category: {
              in: ['PUBLIC_DATA_EXPOSURE', 'POTENTIAL_SECURITY_EXPOSURE'],
            },
          }
        : {}),
    };
    const [items, total] = await Promise.all([
      this.prisma.dataAuditFinding.findMany({
        where,
        orderBy: [{ id: 'desc' }],
        skip: input.skip ?? 0,
        take: Math.min(input.take ?? 50, 200),
        include: {
          profile: {
            select: {
              id: true,
              displayName: true,
              slug: true,
              agentType: true,
            },
          },
        },
      }),
      this.prisma.dataAuditFinding.count({ where }),
    ]);
    return { auditRunId, total, items };
  }

  async updateFindingStatus(
    id: number,
    status: 'OPEN' | 'REVIEWED' | 'ACCEPTED_RISK' | 'FALSE_POSITIVE' | 'FIXED',
    userId: number,
    reviewNote?: string,
  ) {
    const finding = await this.prisma.dataAuditFinding.update({
      where: { id },
      data: {
        status,
        reviewedByUserId: userId,
        reviewedAt: new Date(),
        reviewNote: reviewNote ?? null,
      },
    });
    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Data audit finding status updated',
      route: 'updateDataAuditFindingStatus',
      metadata: { findingId: id, status },
    });
    return finding;
  }

  async listSchemaFields(auditRunId?: number) {
    const id = auditRunId ?? (await this.latestCompletedRunId());
    if (!id) return [];
    return this.prisma.dataAuditSchemaField.findMany({
      where: { auditRunId: id },
      orderBy: { fieldPath: 'asc' },
    });
  }

  async updateSchemaField(
    id: number,
    input: {
      classification?:
        | 'PUBLIC'
        | 'PERSONAL'
        | 'INTERNAL'
        | 'SENSITIVE'
        | 'SECURITY_RELEVANT'
        | 'UNKNOWN';
      expectedPublic?: boolean | null;
      academyUseful?: boolean | null;
      notes?: string | null;
    },
    userId: number,
  ) {
    const updated = await this.prisma.dataAuditSchemaField.update({
      where: { id },
      data: {
        ...(input.classification ? { classification: input.classification } : {}),
        ...(input.expectedPublic !== undefined
          ? { expectedPublic: input.expectedPublic }
          : {}),
        ...(input.academyUseful !== undefined
          ? { academyUseful: input.academyUseful }
          : {}),
        ...(input.notes !== undefined ? { notes: input.notes } : {}),
      },
    });
    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Data audit schema field policy updated',
      route: 'updateDataAuditSchemaField',
      metadata: { schemaFieldId: id },
    });
    return updated;
  }

  async startAudit(userId: number) {
    const active = await this.prisma.dataAuditRun.findFirst({
      where: { status: { in: ['PENDING', 'RUNNING'] } },
    });
    if (active) {
      throw new ConflictException(
        'An audit run is already in progress. Wait for it to finish before starting another.',
      );
    }

    const run = await this.prisma.dataAuditRun.create({
      data: {
        status: 'PENDING',
        source: 'REQUEST_PUBLIC_API',
        sourceBaseUrl: this.publicApi.baseUrl,
        requestedByUserId: userId,
      },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Data audit run started',
      route: 'startDataAuditRun',
      metadata: { auditRunId: run.id },
    });

    void this.executeRun(run.id, userId);
    return run;
  }

  private async latestCompletedRunId(): Promise<number | null> {
    const latest = await this.prisma.dataAuditRun.findFirst({
      where: { status: 'COMPLETED' },
      orderBy: { completedAt: 'desc' },
      select: { id: true },
    });
    return latest?.id ?? null;
  }

  private async executeRun(runId: number, userId: number) {
    try {
      await this.prisma.dataAuditRun.update({
        where: { id: runId },
        data: { status: 'RUNNING', startedAt: new Date() },
      });

      const previous = await this.prisma.dataAuditRun.findFirst({
        where: { status: 'COMPLETED', id: { not: runId } },
        orderBy: { completedAt: 'desc' },
        include: {
          profiles: { select: { sourceProfileId: true, payloadHash: true } },
          schemaFields: {
            select: {
              fieldPath: true,
              classification: true,
              expectedPublic: true,
              academyUseful: true,
              notes: true,
            },
          },
        },
      });

      const agentTypes = await this.publicApi.getAgentTypes();
      const { profiles: rawProfiles, requests } =
        await this.publicApi.fetchAllAgents();

      await this.prisma.dataAuditSnapshot.create({
        data: {
          auditRunId: runId,
          sourceEndpoint: '/agent-types',
          sourceRecordType: 'AGENT_TYPES',
          payloadHash: hashPayload(agentTypes.data ?? {}),
          rawPayload: (agentTypes.data ?? {}) as Prisma.InputJsonValue,
        },
      });

      const normalized = rawProfiles.map((raw) => this.normalizer.normalize(raw));
      const previousIds = new Set(
        previous?.profiles.map((p) => p.sourceProfileId) ?? [],
      );
      const previousHash = new Map(
        previous?.profiles.map((p) => [p.sourceProfileId, p.payloadHash]) ?? [],
      );
      const currentIds = new Set(normalized.map((p) => p.sourceProfileId));

      let newCount = 0;
      let changedCount = 0;
      for (const profile of normalized) {
        if (!previousIds.has(profile.sourceProfileId)) newCount += 1;
        else if (
          previousHash.get(profile.sourceProfileId) !== profile.payloadHash
        ) {
          changedCount += 1;
        }
      }
      const removedCount = [...previousIds].filter(
        (id) => !currentIds.has(id),
      ).length;

      const maxSnapshots = Number(
        process.env.REQUEST_PUBLIC_API_MAX_PROFILES || 5000,
      );
      for (const raw of rawProfiles.slice(0, maxSnapshots)) {
        const sourceProfileId = String(
          (raw as { id?: unknown; slug?: unknown }).id ??
            (raw as { slug?: unknown }).slug ??
            '',
        );
        await this.prisma.dataAuditSnapshot.create({
          data: {
            auditRunId: runId,
            sourceEndpoint: '/agents',
            sourceRecordId: sourceProfileId || null,
            sourceRecordType: 'AGENT_PROFILE',
            payloadHash: hashPayload(raw),
            rawPayload: raw as Prisma.InputJsonValue,
          },
        });
      }

      const createdProfiles: Array<{
        rowId: number;
        sourceProfileId: string;
      }> = [];
      for (const profile of normalized) {
        const row = await this.prisma.dataAuditProfile.create({
          data: {
            auditRunId: runId,
            sourceProfileId: profile.sourceProfileId,
            sourceUserId: profile.sourceUserId,
            slug: profile.slug,
            firstName: profile.firstName,
            lastName: profile.lastName,
            displayName: profile.displayName,
            agentType: profile.agentType,
            agencyName: profile.agencyName,
            yearsInBusiness: profile.yearsInBusiness,
            yearsInArea: profile.yearsInArea,
            contractsCompleted: profile.contractsCompleted,
            states: profile.states as Prisma.InputJsonValue,
            cities: profile.cities as Prisma.InputJsonValue,
            clientSpecializations:
              profile.clientSpecializations as Prisma.InputJsonValue,
            propertyTypes: profile.propertyTypes as Prisma.InputJsonValue,
            pricePoints: profile.pricePoints as Prisma.InputJsonValue,
            loanTypes: profile.loanTypes as Prisma.InputJsonValue,
            certifications: profile.certifications as Prisma.InputJsonValue,
            documentReferenceCount: profile.documentReferenceCount,
            isPublic: profile.isPublic,
            isVerified: profile.isVerified,
            verificationStatus: profile.verificationStatus,
            isProfileComplete: profile.isProfileComplete,
            profileCompleteness: profile.profileCompleteness,
            hasEmail: profile.hasEmail,
            hasPhone: profile.hasPhone,
            hasVerificationNote: profile.hasVerificationNote,
            hasVerifiedBy: profile.hasVerifiedBy,
            hasDocumentReferences: profile.hasDocumentReferences,
            hasTokenLikeFields: profile.hasTokenLikeFields,
            sourceCreatedAt: profile.sourceCreatedAt,
            sourceUpdatedAt: profile.sourceUpdatedAt,
            normalizedPayload: profile.normalizedPayload as Prisma.InputJsonValue,
            payloadHash: profile.payloadHash,
          },
        });
        createdProfiles.push({
          rowId: row.id,
          sourceProfileId: profile.sourceProfileId,
        });
      }

      const profileIdBySource = new Map(
        createdProfiles.map((p) => [p.sourceProfileId, p.rowId]),
      );

      const previousSchemaPaths =
        previous?.schemaFields.map((f) => f.fieldPath) ?? [];
      const discrepancy = runDiscrepancyRules(normalized, {
        previousSchemaPaths,
      });
      const exposure = runExposureRules(normalized);
      if (removedCount > 0) {
        discrepancy.push({
          ruleCode: 'DA-015',
          category: 'SCHEMA_DRIFT',
          severity: 'INFO',
          title: 'Profiles missing from latest public listing',
          description: `${removedCount} previously seen profile(s) were not returned by the latest public endpoint.`,
          actualValue: { removedCount },
        });
      }

      for (const finding of [...discrepancy, ...exposure]) {
        await this.prisma.dataAuditFinding.create({
          data: {
            auditRunId: runId,
            profileId: finding.sourceProfileId
              ? profileIdBySource.get(finding.sourceProfileId) ?? null
              : null,
            category: finding.category,
            severity: finding.severity,
            ruleCode: finding.ruleCode,
            title: finding.title,
            description: finding.description,
            fieldPath: finding.fieldPath,
            expectedValue: finding.expectedValue as Prisma.InputJsonValue,
            actualValue: finding.actualValue as Prisma.InputJsonValue,
            recommendation: finding.recommendation,
          },
        });
      }

      const schemaFields = this.schemaAnalysis.analyzeProfiles(rawProfiles);
      const previousPolicy = new Map(
        previous?.schemaFields.map((f) => [f.fieldPath, f]) ?? [],
      );
      const previousPathSet = new Set(previousSchemaPaths);
      const currentPathSet = new Set(schemaFields.map((f) => f.fieldPath));
      let schemaAdded = 0;
      let schemaRemoved = 0;
      for (const path of currentPathSet) {
        if (!previousPathSet.has(path)) schemaAdded += 1;
      }
      for (const path of previousPathSet) {
        if (!currentPathSet.has(path)) schemaRemoved += 1;
      }
      if (previousPathSet.size > 0 && (schemaAdded > 0 || schemaRemoved > 0)) {
        await this.prisma.dataAuditFinding.create({
          data: {
            auditRunId: runId,
            category: 'SCHEMA_DRIFT',
            severity: 'INFO',
            ruleCode: 'DA-014',
            title: 'Schema drift detected versus previous audit',
            description: `Newly observed fields: ${schemaAdded}. Removed fields: ${schemaRemoved}.`,
            fieldPath: 'schema',
            actualValue: { schemaAdded, schemaRemoved } as Prisma.InputJsonValue,
          },
        });
      }

      for (const field of schemaFields) {
        const prior = previousPolicy.get(field.fieldPath);
        await this.prisma.dataAuditSchemaField.create({
          data: {
            auditRunId: runId,
            fieldPath: field.fieldPath,
            detectedTypes: field.detectedTypes as Prisma.InputJsonValue,
            occurrenceCount: field.occurrenceCount,
            profileCoverage: field.profileCoverage,
            // Preserve manual admin classifications from prior completed audit.
            classification: prior?.classification ?? field.classification,
            expectedPublic:
              prior?.expectedPublic !== undefined
                ? prior.expectedPublic
                : field.expectedPublic,
            academyUseful:
              prior?.academyUseful !== undefined
                ? prior.academyUseful
                : field.academyUseful,
            sampleValueMasked: field.sampleValueMasked,
            notes: prior?.notes ?? null,
          },
        });
      }

      const agentCount = normalized.filter((p) =>
        String(p.agentType ?? '').toLowerCase().includes('agent'),
      ).length;
      const lenderCount = normalized.filter((p) =>
        String(p.agentType ?? '').toLowerCase().includes('lender'),
      ).length;
      const profilesWithAvatar = normalized.filter((p) => {
        const payload = p.normalizedPayload as {
          avatarPath?: string | null;
          avatarUrl?: string | null;
        };
        return Boolean(payload.avatarPath || payload.avatarUrl);
      }).length;

      const availableCount = normalized.filter((p) => p.isAvailable === true)
        .length;
      const unavailableCount = normalized.filter(
        (p) => p.isAvailable === false,
      ).length;
      const availabilityUnknown = normalized.filter(
        (p) => p.isAvailable == null,
      ).length;

      const overviewMetrics = {
        totalProfiles: normalized.length,
        agents: agentCount,
        lenders: lenderCount,
        profilesWithAvatar,
        profilesMissingAvatar: normalized.length - profilesWithAvatar,
        verified: normalized.filter((p) => p.isVerified).length,
        publicProfiles: normalized.filter((p) => p.isPublic !== false).length,
        privateProfiles: normalized.filter((p) => p.isPublic === false).length,
        available: availableCount,
        unavailable: unavailableCount,
        availabilityUnknown,
        featured: normalized.filter((p) => p.isFeatured === true).length,
        incomplete: normalized.filter((p) => p.isProfileComplete === false)
          .length,
        emailExposed: normalized.filter((p) => p.hasEmail).length,
        phoneExposed: normalized.filter((p) => p.hasPhone).length,
        verificationNotes: normalized.filter((p) => p.hasVerificationNote)
          .length,
        documentReferences: normalized.filter((p) => p.hasDocumentReferences)
          .length,
        openFindings: discrepancy.length + exposure.length,
        highOrCritical: [...discrepancy, ...exposure].filter((f) =>
          ['HIGH', 'CRITICAL'].includes(f.severity),
        ).length,
        schemaAdded,
        schemaRemoved,
        sourceScope: {
          endpoint: '/agents',
          listedProfiles: normalized.length,
          note:
            'Counts reflect only profiles returned by the public RE-Quest /agents listing. Private, deleted, or admin-only accounts are not included — re-running the audit will not change totals unless that public listing changes.',
        },
        distributions: buildDistributions(normalized, [
          ...discrepancy,
          ...exposure,
        ]),
      };

      const insights = this.contentInsights.build(normalized);

      await this.prisma.dataAuditRun.update({
        where: { id: runId },
        data: {
          status: 'COMPLETED',
          completedAt: new Date(),
          requestCount: requests.length + 1,
          profileCount: normalized.length,
          agentCount,
          lenderCount,
          newProfileCount: newCount,
          changedProfileCount: changedCount,
          removedProfileCount: removedCount,
          discrepancyCount: discrepancy.length,
          exposureFindingCount: exposure.length,
          schemaFieldCount: schemaFields.length,
          overviewMetrics: overviewMetrics as Prisma.InputJsonValue,
          contentInsights: insights as Prisma.InputJsonValue,
        },
      });

      await createLog({
        action: LogAction.CUSTOM_ACTION,
        userId,
        details: 'Data audit run completed',
        route: 'executeDataAuditRun',
        metadata: { auditRunId: runId, profileCount: normalized.length },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown audit failure';
      this.logger.error(`Data audit run ${runId} failed: ${message}`);
      await this.prisma.dataAuditRun.update({
        where: { id: runId },
        data: {
          status: 'FAILED',
          failedAt: new Date(),
          errorMessage: message.slice(0, 2000),
        },
      });
      await createLog({
        action: LogAction.CUSTOM_ACTION,
        userId,
        details: 'Data audit run failed',
        route: 'executeDataAuditRun',
        metadata: { auditRunId: runId, error: message.slice(0, 500) },
      });
    }
  }
}

function buildDistributions(
  profiles: ReturnType<ProfileNormalizerService['normalize']>[],
  findings: { severity: string; ruleCode?: string; title?: string }[],
) {
  const bucketYears = (y: number) => {
    if (y <= 3) return '0–3 years';
    if (y <= 7) return '4–7 years';
    if (y <= 15) return '8–15 years';
    return '16+ years';
  };
  const bucketContracts = (c: number) => {
    if (c <= 5) return '0–5 contracts';
    if (c <= 15) return '6–15 contracts';
    if (c <= 30) return '16–30 contracts';
    return '31+ contracts';
  };
  const countMap = (values: string[]) => {
    const map = new Map<string, number>();
    for (const v of values) {
      const label = humanizeLabel(v);
      if (!label) continue;
      map.set(label, (map.get(label) ?? 0) + 1);
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([label, count]) => ({ label, count }));
  };

  const totalFindings = findings.length || 1;
  const severityOrder = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO'];
  const findingsBySeverityDetail = severityOrder
    .map((severity) => {
      const items = findings.filter((f) => f.severity === severity);
      if (!items.length) return null;
      const ruleCounts = new Map<string, { title: string; count: number }>();
      for (const item of items) {
        const code = item.ruleCode || 'UNKNOWN';
        const current = ruleCounts.get(code) ?? {
          title: item.title || code,
          count: 0,
        };
        current.count += 1;
        ruleCounts.set(code, current);
      }
      const guide = FINDING_SEVERITY_GUIDE[severity];
      return {
        severity,
        label: guide?.label ?? humanizeLabel(severity),
        color: FINDING_SEVERITY_COLORS[severity] ?? '#64748B',
        count: items.length,
        percentage: Number(((items.length / totalFindings) * 100).toFixed(1)),
        meaning: guide?.meaning ?? '',
        examples: guide?.examples ?? '',
        topRules: [...ruleCounts.entries()]
          .sort((a, b) => b[1].count - a[1].count)
          .slice(0, 3)
          .map(([code, meta]) => ({
            code,
            title: meta.title,
            count: meta.count,
          })),
      };
    })
    .filter(Boolean);

  return {
    experience: countMap(
      profiles
        .map((p) => p.yearsInBusiness)
        .filter((v): v is number => typeof v === 'number')
        .map(bucketYears),
    ),
    contracts: countMap(
      profiles
        .map((p) => p.contractsCompleted)
        .filter((v): v is number => typeof v === 'number')
        .map(bucketContracts),
    ),
    agentTypes: countMap(
      profiles.map((p) => p.agentType || 'Unknown').filter(Boolean),
    ),
    completeness: countMap(
      profiles.map((p) => {
        if (p.isProfileComplete === true) return 'Complete';
        if (p.isProfileComplete === false) return 'Incomplete';
        return 'Unknown';
      }),
    ),
    specializations: countMap(
      profiles.flatMap((p) => p.clientSpecializations),
    ),
    propertyTypes: countMap(profiles.flatMap((p) => p.propertyTypes)),
    cities: countMap(profiles.flatMap((p) => p.cities)),
    availability: countMap(
      profiles.map((p) => {
        if (p.isAvailable === true) return 'Available (active)';
        if (p.isAvailable === false) return 'Unavailable (inactive)';
        return 'Unknown';
      }),
    ),
    verificationStatus: countMap(
      profiles.map((p) => p.verificationStatus || 'Unknown'),
    ),
    subscriptionStatus: countMap(
      profiles.map((p) => p.subscriptionStatus || 'None / unknown'),
    ),
    findingsBySeverity: countMap(findings.map((f) => f.severity)),
    findingsBySeverityDetail,
    findingsCountingNote:
      'Each number is a count of individual rule findings from the latest audit — not unique profiles. One profile can generate multiple findings.',
    /** New RE-Quest professionals by calendar month (source createdAt). */
    newRegistrationsByMonth: buildNewRegistrationsByMonth(profiles),
    /** Map pins for demographic visualization (API coords or city lookup). */
    geoMap: buildGeoMapPayload(profiles),
  };
}

const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function buildNewRegistrationsByMonth(
  profiles: ReturnType<ProfileNormalizerService['normalize']>[],
) {
  const byYearMonth = new Map<number, number[]>();

  for (const profile of profiles) {
    const created = profile.sourceCreatedAt;
    if (!created || Number.isNaN(created.getTime())) continue;
    const year = created.getUTCFullYear();
    const monthIndex = created.getUTCMonth(); // 0–11
    if (!byYearMonth.has(year)) {
      byYearMonth.set(year, Array.from({ length: 12 }, () => 0));
    }
    const counts = byYearMonth.get(year)!;
    counts[monthIndex] += 1;
  }

  const availableYears = [...byYearMonth.keys()].sort((a, b) => b - a);
  const byYear: Record<
    string,
    Array<{ month: number; label: string; count: number }>
  > = {};

  for (const year of availableYears) {
    const counts = byYearMonth.get(year)!;
    byYear[String(year)] = MONTH_LABELS.map((label, index) => ({
      month: index + 1,
      label,
      count: counts[index] ?? 0,
    }));
  }

  const defaultYear =
    availableYears[0] ?? new Date().getUTCFullYear();

  return {
    availableYears,
    defaultYear,
    byYear,
    missingCreatedAt: profiles.filter(
      (p) => !p.sourceCreatedAt || Number.isNaN(p.sourceCreatedAt.getTime()),
    ).length,
  };
}
