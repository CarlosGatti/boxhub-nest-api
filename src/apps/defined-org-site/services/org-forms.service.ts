import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  DefinedOrganizationFormNotificationStatus,
  DefinedOrganizationFormSubmissionStatus,
  Prisma,
} from '@prisma/client';
import type { Request } from 'express';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { MailService } from '../../../core/services/providers/mail/mail.service';
import { hashIp } from '../../../domains/review-cards/common/ip-hash';
import { createInMemoryRateLimiter } from '../../../domains/review-cards/common/rate-limit';
import { parsePagination, paginatedResponse } from '../utils/pagination.util';
import { OrgSiteContextService } from './org-site-context.service';

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_PER_WINDOW = 8;

@Injectable()
export class OrgFormsService {
  private readonly log = new Logger(OrgFormsService.name);
  private readonly limiter = createInMemoryRateLimiter(RATE_WINDOW_MS, RATE_MAX_PER_WINDOW);

  constructor(
    private readonly prisma: PrismaService,
    private readonly context: OrgSiteContextService,
    private readonly mailService: MailService,
  ) {}

  private clientIp(req: Request): string {
    const xf = req.headers['x-forwarded-for'];
    const raw = Array.isArray(xf)
      ? xf[0]
      : typeof xf === 'string'
        ? xf.split(',')[0].trim()
        : '';
    return (raw || req.ip || req.socket?.remoteAddress || 'unknown').toString();
  }

  private trimOpt(value?: string | null): string | undefined {
    if (value == null) return undefined;
    const t = value.trim();
    return t.length ? t : undefined;
  }

  private isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async getFormSchema(orgSlug: string, formKey: string) {
    const org = await this.context.resolveOrganizationBySlug(orgSlug);
    const form = await this.prisma.definedOrganizationFormDefinition.findUnique({
      where: {
        organizationId_key: { organizationId: org.id, key: formKey },
      },
    });
    if (!form) {
      throw new NotFoundException(`Form "${formKey}" not found`);
    }
    return {
      key: form.key,
      label: form.label,
      ...(form.schema as Record<string, unknown>),
    };
  }

  async submitContact(orgSlug: string, body: Record<string, unknown>, req: Request) {
    await this.rateLimit(req);
    const org = await this.context.resolveOrganizationBySlug(orgSlug);
    await this.ensureForm(org.id, 'contact');

    const name = this.trimOpt(body.name as string);
    const email = this.trimOpt(body.email as string);
    const phone = this.trimOpt(body.phone as string);
    const subject = this.trimOpt(body.subject as string);
    const message = this.trimOpt(body.message as string);

    if (!name) throw new BadRequestException('name is required');
    if (!email || !this.isValidEmail(email)) throw new BadRequestException('valid email is required');
    if (!message) throw new BadRequestException('message is required');

    const payload = { name, email, phone, subject, message };
    const submission = await this.createSubmission({
      organizationId: org.id,
      formKey: 'contact',
      payload,
      req,
      source: `${org.slug}-web`,
    });

    return { ok: true, id: submission.id };
  }

  async submitProductionEvent(orgSlug: string, body: Record<string, unknown>, req: Request) {
    await this.rateLimit(req);
    const org = await this.context.resolveOrganizationBySlug(orgSlug);
    const form = await this.ensureForm(org.id, 'production_event');
    const schema = form.schema as { fields?: { name: string; options?: string[] }[] };
    const servicesField = schema.fields?.find((f) => f.name === 'services');
    const allowedServices = new Set(servicesField?.options ?? []);

    const name = this.trimOpt(body.name as string);
    const email = this.trimOpt(body.email as string);
    const phone = this.trimOpt(body.phone as string);
    const startDate = this.trimOpt(body.start_date as string);
    const endDate = this.trimOpt(body.end_date as string);
    const location = this.trimOpt(body.location as string);
    const comments = this.trimOpt(body.comments as string);

    if (!name) throw new BadRequestException('name is required');
    if (!email || !this.isValidEmail(email)) throw new BadRequestException('valid email is required');
    if (!phone) throw new BadRequestException('phone is required');
    if (!startDate) throw new BadRequestException('start_date is required');
    if (!endDate) throw new BadRequestException('end_date is required');
    if (!location) throw new BadRequestException('location is required');
    if (!comments) throw new BadRequestException('comments is required');

    if (endDate < startDate) {
      throw new BadRequestException('end_date must be on or after start_date');
    }

    let services: string[] | undefined;
    if (body.services != null) {
      if (!Array.isArray(body.services)) {
        throw new BadRequestException('services must be an array');
      }
      const unknown = body.services.filter(
        (s) => typeof s === 'string' && !allowedServices.has(s),
      );
      if (unknown.length) {
        throw new UnprocessableEntityException(
          `Unknown services: ${unknown.join(', ')}`,
        );
      }
      services = body.services.filter((s): s is string => typeof s === 'string');
    }

    const payload = {
      name,
      email,
      phone,
      company: this.trimOpt(body.company as string),
      event_name: this.trimOpt(body.event_name as string),
      event_type: this.trimOpt(body.event_type as string),
      start_date: startDate,
      end_date: endDate,
      location,
      attendance: this.trimOpt(body.attendance as string),
      setting: this.trimOpt(body.setting as string),
      services,
      services_other: this.trimOpt(body.services_other as string),
      budget: this.trimOpt(body.budget as string),
      comments,
    };

    const submission = await this.createSubmission({
      organizationId: org.id,
      formKey: 'production_event',
      payload,
      req,
      source: `${org.slug}-web`,
    });

    return { ok: true, id: submission.id };
  }

  async listSubmissionsAdmin(
    userId: number,
    orgSlug: string,
    formKey: string,
    query: { page?: string; per_page?: string; status?: string },
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const { page, perPage, skip } = parsePagination({
      ...query,
      defaultPerPage: 20,
      maxPerPage: 100,
    });

    const where: Prisma.DefinedOrganizationFormSubmissionWhereInput = {
      organizationId: org.id,
      formKey,
    };
    if (query.status) {
      const status = query.status.toUpperCase() as DefinedOrganizationFormSubmissionStatus;
      if (!['NEW', 'READ', 'ARCHIVED'].includes(status)) {
        throw new BadRequestException('Invalid status filter');
      }
      where.status = status;
    }

    const [rows, total] = await Promise.all([
      this.prisma.definedOrganizationFormSubmission.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: perPage,
      }),
      this.prisma.definedOrganizationFormSubmission.count({ where }),
    ]);

    return paginatedResponse(
      rows.map((row) => this.toAdminListItem(row)),
      total,
      page,
      perPage,
    );
  }

  async getSubmissionAdmin(
    userId: number,
    orgSlug: string,
    formKey: string,
    id: string,
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const row = await this.prisma.definedOrganizationFormSubmission.findFirst({
      where: { id, organizationId: org.id, formKey },
    });
    if (!row) {
      throw new NotFoundException('Submission not found');
    }
    return this.toAdminDetail(row);
  }

  async patchSubmissionAdmin(
    userId: number,
    orgSlug: string,
    formKey: string,
    id: string,
    body: { status?: string },
  ) {
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    const existing = await this.prisma.definedOrganizationFormSubmission.findFirst({
      where: { id, organizationId: org.id, formKey },
    });
    if (!existing) {
      throw new NotFoundException('Submission not found');
    }
    if (!body.status) {
      throw new BadRequestException('status is required');
    }
    const status = body.status.toUpperCase() as DefinedOrganizationFormSubmissionStatus;
    if (!['NEW', 'READ', 'ARCHIVED'].includes(status)) {
      throw new BadRequestException('Invalid status');
    }
    const updated = await this.prisma.definedOrganizationFormSubmission.update({
      where: { id },
      data: { status },
    });
    return this.toAdminDetail(updated);
  }

  private async ensureForm(organizationId: number, formKey: string) {
    const form = await this.prisma.definedOrganizationFormDefinition.findUnique({
      where: { organizationId_key: { organizationId, key: formKey } },
    });
    if (!form) {
      throw new NotFoundException(`Form "${formKey}" is not configured`);
    }
    return form;
  }

  private async rateLimit(req: Request) {
    const ip = this.clientIp(req);
    const salt =
      process.env.DEFINED_LEAD_IP_HASH_SALT ??
      process.env.REVIEW_CARDS_IP_HASH_SALT ??
      '';
    const ipKey = hashIp(ip, salt) ?? 'anonymous';
    const rate = this.limiter(ipKey);
    if (!rate.allowed) {
      throw new HttpException(
        'Too many submissions. Please try again shortly.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  private async createSubmission(params: {
    organizationId: number;
    formKey: string;
    payload: Record<string, unknown>;
    req: Request;
    source: string;
  }) {
    const ip = this.clientIp(params.req);
    const salt =
      process.env.DEFINED_LEAD_IP_HASH_SALT ??
      process.env.REVIEW_CARDS_IP_HASH_SALT ??
      '';
    const ipHash = hashIp(ip, salt);

    const submission = await this.prisma.definedOrganizationFormSubmission.create({
      data: {
        organizationId: params.organizationId,
        formKey: params.formKey,
        payload: params.payload as Prisma.InputJsonValue,
        source: params.source,
        ipHash,
        userAgent: this.trimOpt(params.req.headers['user-agent'] as string),
        status: DefinedOrganizationFormSubmissionStatus.NEW,
        notificationStatus: DefinedOrganizationFormNotificationStatus.PENDING,
      },
    });

    void this.sendNotification(submission.id);
    return submission;
  }

  private async sendNotification(submissionId: string) {
    const submission = await this.prisma.definedOrganizationFormSubmission.findUnique({
      where: { id: submissionId },
      include: {
        organization: {
          include: {
            formDefinitions: true,
          },
        },
      },
    });
    if (!submission) return;

    const formDef = submission.organization.formDefinitions.find(
      (f) => f.key === submission.formKey,
    );
    const notifyTo = (formDef?.notificationEmail ?? '').trim();
    if (!notifyTo) {
      this.log.warn(`No notification email for form ${submission.formKey}`);
      await this.prisma.definedOrganizationFormSubmission.update({
        where: { id: submissionId },
        data: { notificationStatus: DefinedOrganizationFormNotificationStatus.FAILED },
      });
      return;
    }

    const payload = submission.payload as Record<string, unknown>;
    const subjectLabel =
      submission.formKey === 'contact'
        ? 'Contact form'
        : 'Production event brief';

    try {
      await this.mailService.send({
        to: notifyTo,
        subject: `[${submission.organization.name}] New ${subjectLabel}`,
        path: 'defined_org_form_notification',
        variables: {
          organizationName: submission.organization.name,
          formKey: submission.formKey,
          formLabel: formDef?.label ?? submission.formKey,
          submissionId: submission.id,
          createdAt: submission.createdAt.toISOString(),
          payloadJson: JSON.stringify(payload, null, 2),
          payloadRows: Object.entries(payload).map(([key, value]) => ({
            key,
            value: Array.isArray(value) ? value.join(', ') : String(value ?? ''),
          })),
          year: new Date().getFullYear(),
        },
      });
      await this.prisma.definedOrganizationFormSubmission.update({
        where: { id: submissionId },
        data: { notificationStatus: DefinedOrganizationFormNotificationStatus.SENT },
      });
    } catch (err) {
      this.log.error(
        `Form notification failed: ${err instanceof Error ? err.message : err}`,
      );
      await this.prisma.definedOrganizationFormSubmission.update({
        where: { id: submissionId },
        data: { notificationStatus: DefinedOrganizationFormNotificationStatus.FAILED },
      });
    }
  }

  private toAdminListItem(row: {
    id: string;
    formKey: string;
    payload: unknown;
    status: DefinedOrganizationFormSubmissionStatus;
    createdAt: Date;
  }) {
    const payload = row.payload as Record<string, unknown>;
    return {
      id: row.id,
      form_key: row.formKey,
      status: row.status.toLowerCase(),
      created_at: row.createdAt.toISOString(),
      name: payload.name ?? null,
      email: payload.email ?? null,
      event_name: payload.event_name ?? null,
      event_type: payload.event_type ?? null,
      start_date: payload.start_date ?? null,
      end_date: payload.end_date ?? null,
      subject: payload.subject ?? null,
    };
  }

  private toAdminDetail(row: {
    id: string;
    formKey: string;
    payload: unknown;
    status: DefinedOrganizationFormSubmissionStatus;
    source: string | null;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: row.id,
      form_key: row.formKey,
      status: row.status.toLowerCase(),
      source: row.source,
      payload: row.payload,
      created_at: row.createdAt.toISOString(),
      updated_at: row.updatedAt.toISOString(),
    };
  }
}
