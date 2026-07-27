import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'crypto';
import { LogAction, Prisma } from '@prisma/client';
import { PrismaService } from '../../../../core/prisma/prisma.service';
import { resolveFrontendUrl } from '../../../../core/auth/utils/resolve-frontend-url.util';
import { createLog } from '../../../../core/services/create-log';
import { buildGeoMapPayload } from '../utils/geo-map.util';
import {
  buildShareReportPayload,
  pickHighestSeverity,
  scrubShareText,
} from '../utils/share-report.util';

export type CreateDataAuditShareInput = {
  auditRunId?: number;
  title?: string;
  recipientName?: string;
  personalMessage?: string;
  inviteCtaLabel?: string;
  invitePath?: string;
  /** Days until expiry. Default 21. Pass 0 for no expiry. */
  expiresInDays?: number;
};

@Injectable()
export class DataAuditShareService {
  constructor(private readonly prisma: PrismaService) {}

  async createShare(userId: number, input: CreateDataAuditShareInput = {}) {
    const run = await this.resolveCompletedRun(input.auditRunId);
    const reportPayload = await this.buildReportForRun(run);

    const expiresInDays =
      input.expiresInDays === undefined ? 21 : input.expiresInDays;
    const expiresAt =
      expiresInDays > 0
        ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
        : null;

    const token = randomBytes(24).toString('hex');
    const share = await this.prisma.dataAuditShare.create({
      data: {
        auditRunId: run.id,
        token,
        title: input.title?.trim() || 'RE-Quest Data Quality Briefing',
        recipientName: input.recipientName?.trim() || null,
        personalMessage: input.personalMessage?.trim() || null,
        inviteCtaLabel:
          input.inviteCtaLabel?.trim() || 'Explore RE-Quest Academy',
        invitePath: normalizeInvitePath(input.invitePath),
        reportPayload: reportPayload as Prisma.InputJsonValue,
        createdByUserId: userId,
        expiresAt,
      },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Data audit share link created',
      route: 'createDataAuditShareLink',
      metadata: { shareId: share.id, auditRunId: run.id },
    });

    return this.toAdminShare(share);
  }

  async listShares(take = 20) {
    const shares = await this.prisma.dataAuditShare.findMany({
      orderBy: { createdAt: 'desc' },
      take: Math.min(take, 50),
    });
    return shares.map((share) => this.toAdminShare(share));
  }

  async revokeShare(id: number, userId: number) {
    const share = await this.prisma.dataAuditShare.findUnique({ where: { id } });
    if (!share) throw new NotFoundException('Share link not found');
    if (share.revokedAt) return this.toAdminShare(share);

    const updated = await this.prisma.dataAuditShare.update({
      where: { id },
      data: { revokedAt: new Date() },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Data audit share link revoked',
      route: 'revokeDataAuditShareLink',
      metadata: { shareId: id },
    });

    return this.toAdminShare(updated);
  }

  async getPublicByToken(token: string) {
    const normalized = token?.trim();
    if (!normalized || normalized.length < 16) {
      throw new BadRequestException('Invalid share token');
    }

    let share = await this.prisma.dataAuditShare.findUnique({
      where: { token: normalized },
    });
    if (!share) throw new NotFoundException('Shared report not found');
    if (share.revokedAt) {
      throw new BadRequestException('This share link has been revoked');
    }
    if (share.expiresAt && share.expiresAt < new Date()) {
      throw new BadRequestException('This share link has expired');
    }

    let report = share.reportPayload as Record<string, unknown> | null;
    if (needsReportUpgrade(report)) {
      const run = await this.prisma.dataAuditRun.findUnique({
        where: { id: share.auditRunId },
      });
      if (run && run.status === 'COMPLETED') {
        const upgraded = await this.buildReportForRun(run);
        share = await this.prisma.dataAuditShare.update({
          where: { id: share.id },
          data: {
            reportPayload: upgraded as Prisma.InputJsonValue,
            viewCount: { increment: 1 },
            lastViewedAt: new Date(),
          },
        });
        report = upgraded as Record<string, unknown>;
      } else {
        await this.prisma.dataAuditShare.update({
          where: { id: share.id },
          data: {
            viewCount: { increment: 1 },
            lastViewedAt: new Date(),
          },
        });
      }
    } else {
      await this.prisma.dataAuditShare.update({
        where: { id: share.id },
        data: {
          viewCount: { increment: 1 },
          lastViewedAt: new Date(),
        },
      });
    }

    const base =
      process.env.ACADEMY_FRONTEND_URL?.trim() ||
      process.env.REQUEST_ACADEMY_FRONTEND_URL?.trim() ||
      resolveFrontendUrl('ACADEMY');
    const invitePath = normalizeInvitePath(share.invitePath);
    return {
      title: share.title,
      recipientName: share.recipientName,
      personalMessage: share.personalMessage,
      inviteCtaLabel: share.inviteCtaLabel || 'Explore RE-Quest Academy',
      inviteUrl: `${stripSlash(base)}${invitePath}`,
      expiresAt: share.expiresAt,
      report: report ?? share.reportPayload,
    };
  }

  private async buildReportForRun(run: {
    id: number;
    completedAt: Date | null;
    profileCount: number;
    agentCount: number;
    lenderCount: number;
    discrepancyCount: number;
    exposureFindingCount: number;
    schemaFieldCount: number;
    overviewMetrics: unknown;
    contentInsights: unknown;
  }) {
    const findings = await this.prisma.dataAuditFinding.groupBy({
      by: ['severity'],
      where: { auditRunId: run.id },
      _count: { _all: true },
    });
    const byCategory = await this.prisma.dataAuditFinding.groupBy({
      by: ['category'],
      where: { auditRunId: run.id },
      _count: { _all: true },
    });

    const profiles = await this.prisma.dataAuditProfile.findMany({
      where: { auditRunId: run.id },
      orderBy: [{ displayName: 'asc' }, { id: 'asc' }],
      select: {
        id: true,
        sourceProfileId: true,
        displayName: true,
        slug: true,
        agentType: true,
        agencyName: true,
        yearsInBusiness: true,
        yearsInArea: true,
        contractsCompleted: true,
        cities: true,
        isVerified: true,
        isProfileComplete: true,
        hasEmail: true,
        hasPhone: true,
        hasDocumentReferences: true,
        documentReferenceCount: true,
        normalizedPayload: true,
      },
    });

    const findingsForProfiles = await this.prisma.dataAuditFinding.findMany({
      where: { auditRunId: run.id, profileId: { not: null } },
      select: {
        profileId: true,
        severity: true,
        category: true,
      },
    });

    const byProfile = new Map<
      number,
      { severities: string[]; exposureCount: number; total: number }
    >();
    for (const finding of findingsForProfiles) {
      if (finding.profileId == null) continue;
      const current = byProfile.get(finding.profileId) ?? {
        severities: [],
        exposureCount: 0,
        total: 0,
      };
      current.total += 1;
      current.severities.push(finding.severity);
      if (
        finding.category === 'PUBLIC_DATA_EXPOSURE' ||
        finding.category === 'POTENTIAL_SECURITY_EXPOSURE'
      ) {
        current.exposureCount += 1;
      }
      byProfile.set(finding.profileId, current);
    }

    const shareProfiles = profiles.map((profile) => {
      const stats = byProfile.get(profile.id);
      const cities = Array.isArray(profile.cities)
        ? profile.cities.map((city) => String(city))
        : [];
      return {
        displayName: profile.displayName,
        slug: profile.slug,
        agentType: profile.agentType,
        agencyName: profile.agencyName,
        yearsInBusiness: profile.yearsInBusiness,
        yearsInArea: profile.yearsInArea,
        contractsCompleted: profile.contractsCompleted,
        cities,
        isVerified: profile.isVerified,
        isProfileComplete: profile.isProfileComplete,
        hasEmail: profile.hasEmail,
        hasPhone: profile.hasPhone,
        hasDocumentReferences: profile.hasDocumentReferences,
        documentReferenceCount: profile.documentReferenceCount,
        findingCount: stats?.total ?? 0,
        highestSeverity: pickHighestSeverity(stats?.severities ?? []),
        exposureFindingCount: stats?.exposureCount ?? 0,
      };
    });

    const findingRows = await this.prisma.dataAuditFinding.findMany({
      where: { auditRunId: run.id },
      orderBy: [{ severity: 'asc' }, { id: 'asc' }],
      select: {
        severity: true,
        category: true,
        ruleCode: true,
        title: true,
        description: true,
        recommendation: true,
        fieldPath: true,
        status: true,
        profile: {
          select: { displayName: true, agentType: true },
        },
      },
    });

    const toFindingRow = (finding: (typeof findingRows)[number]) => ({
      severity: finding.severity,
      category: finding.category,
      ruleCode: finding.ruleCode,
      title: finding.title,
      description: scrubShareText(finding.description) ?? '',
      recommendation: scrubShareText(finding.recommendation),
      fieldPath: finding.fieldPath,
      status: finding.status,
      profileName: finding.profile?.displayName ?? null,
      profileType: finding.profile?.agentType ?? null,
    });

    const exposureFindings = findingRows
      .filter(
        (finding) =>
          finding.category === 'PUBLIC_DATA_EXPOSURE' ||
          finding.category === 'POTENTIAL_SECURITY_EXPOSURE',
      )
      .map(toFindingRow);

    const discrepancyFindings = findingRows
      .filter(
        (finding) =>
          finding.category !== 'PUBLIC_DATA_EXPOSURE' &&
          finding.category !== 'POTENTIAL_SECURITY_EXPOSURE',
      )
      .map(toFindingRow);

    const geoMap = buildGeoMapPayload(
      profiles.map((profile) => ({
        sourceProfileId: profile.sourceProfileId,
        displayName: profile.displayName,
        agentType: profile.agentType,
        cities: Array.isArray(profile.cities)
          ? profile.cities.map((city) => String(city))
          : [],
        latitude: readCoord(profile.normalizedPayload, 'latitude'),
        longitude: readCoord(profile.normalizedPayload, 'longitude'),
        normalizedPayload: profile.normalizedPayload,
      })),
    );

    return buildShareReportPayload({
      run,
      findingsBySeverity: findings.map((row) => ({
        label: row.severity,
        count: row._count._all,
      })),
      findingsByCategory: byCategory.map((row) => ({
        label: row.category,
        count: row._count._all,
      })),
      profiles: shareProfiles,
      exposureFindings,
      discrepancyFindings,
      geoMap,
    });
  }

  private async resolveCompletedRun(auditRunId?: number) {
    if (auditRunId) {
      const run = await this.prisma.dataAuditRun.findUnique({
        where: { id: auditRunId },
      });
      if (!run) throw new NotFoundException(`Audit run ${auditRunId} not found`);
      if (run.status !== 'COMPLETED') {
        throw new BadRequestException('Only completed audits can be shared');
      }
      return run;
    }

    const latest = await this.prisma.dataAuditRun.findFirst({
      where: { status: 'COMPLETED' },
      orderBy: { completedAt: 'desc' },
    });
    if (!latest) {
      throw new BadRequestException('No completed audit available to share');
    }
    return latest;
  }

  private toAdminShare(share: {
    id: number;
    auditRunId: number;
    token: string;
    title: string;
    recipientName: string | null;
    personalMessage: string | null;
    inviteCtaLabel: string | null;
    invitePath: string | null;
    viewCount: number;
    lastViewedAt: Date | null;
    expiresAt: Date | null;
    revokedAt: Date | null;
    createdAt: Date;
  }) {
    const base =
      process.env.ACADEMY_FRONTEND_URL?.trim() ||
      process.env.REQUEST_ACADEMY_FRONTEND_URL?.trim() ||
      resolveFrontendUrl('ACADEMY');
    return {
      id: share.id,
      auditRunId: share.auditRunId,
      token: share.token,
      title: share.title,
      recipientName: share.recipientName,
      personalMessage: share.personalMessage,
      inviteCtaLabel: share.inviteCtaLabel,
      invitePath: share.invitePath,
      shareUrl: `${stripSlash(base)}/share/data-audit/${share.token}`,
      viewCount: share.viewCount,
      lastViewedAt: share.lastViewedAt,
      expiresAt: share.expiresAt,
      revokedAt: share.revokedAt,
      createdAt: share.createdAt,
      isActive:
        !share.revokedAt && (!share.expiresAt || share.expiresAt > new Date()),
    };
  }
}

function needsReportUpgrade(report: Record<string, unknown> | null): boolean {
  if (!report || typeof report !== 'object') return true;
  const distributions = report.distributions as
    | Record<string, unknown>
    | undefined;
  const geoMap = distributions?.geoMap as { pins?: unknown[] } | undefined;
  const hasGeo = (geoMap?.pins?.length ?? 0) > 0;
  const hasProfiles = Array.isArray(report.profiles);
  const hasExposure = Array.isArray(report.exposureFindings);
  return !hasGeo || !hasProfiles || !hasExposure;
}

function readCoord(payload: unknown, key: 'latitude' | 'longitude'): number | null {
  if (!payload || typeof payload !== 'object') return null;
  const value = (payload as Record<string, unknown>)[key];
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

function normalizeInvitePath(path?: string | null) {
  const raw = (path || '/register').trim() || '/register';
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    try {
      const url = new URL(raw);
      return `${url.pathname}${url.search}` || '/register';
    } catch {
      return '/register';
    }
  }
  return raw.startsWith('/') ? raw : `/${raw}`;
}

function stripSlash(url: string) {
  return url.replace(/\/$/, '');
}
