import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DefinedOrganizationRole } from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';
import {
  AddDefinedOrganizationMemberInput,
  CreateDefinedOrganizationInput,
  DefinedOrganizationType,
} from './dto/defined-organization.types';
import { DefinedOrganizationRole as GqlDefinedOrganizationRole } from '@generated/prisma/defined-organization-role.enum';

@Injectable()
export class DefinedOrganizationService {
  constructor(private readonly prisma: PrismaService) {}

  private normalizeSlug(slug: string): string {
    return slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async listForUser(userId: number): Promise<DefinedOrganizationType[]> {
    const rows = await this.prisma.definedOrganizationMember.findMany({
      where: { userId, organization: { active: true } },
      include: { organization: true },
      orderBy: { organization: { name: 'asc' } },
    });

    return rows.map((row) => ({
      id: row.organization.id,
      name: row.organization.name,
      slug: row.organization.slug,
      legalName: row.organization.legalName,
      website: row.organization.website,
      active: row.organization.active,
      myRole: row.role as GqlDefinedOrganizationRole,
    }));
  }

  async getForUser(
    userId: number,
    organizationId: number,
  ): Promise<DefinedOrganizationType> {
    const membership = await this.assertMember(userId, organizationId);
    const org = membership.organization;
    return {
      id: org.id,
      name: org.name,
      slug: org.slug,
      legalName: org.legalName,
      website: org.website,
      active: org.active,
      myRole: membership.role as GqlDefinedOrganizationRole,
    };
  }

  async createOrganization(
    userId: number,
    input: CreateDefinedOrganizationInput,
  ): Promise<DefinedOrganizationType> {
    const slug = this.normalizeSlug(input.slug);
    if (!slug) {
      throw new BadRequestException('Organization slug is required');
    }

    const existing = await this.prisma.definedOrganization.findUnique({
      where: { slug },
    });
    if (existing) {
      throw new BadRequestException(`Organization slug "${slug}" is already taken`);
    }

    const org = await this.prisma.definedOrganization.create({
      data: {
        name: input.name.trim(),
        slug,
        legalName: input.legalName?.trim() || null,
        website: input.website?.trim() || null,
        members: {
          create: {
            userId,
            role: DefinedOrganizationRole.OWNER,
          },
        },
      },
    });

    return {
      id: org.id,
      name: org.name,
      slug: org.slug,
      legalName: org.legalName,
      website: org.website,
      active: org.active,
      myRole: DefinedOrganizationRole.OWNER as GqlDefinedOrganizationRole,
    };
  }

  async addMember(
    actorUserId: number,
    input: AddDefinedOrganizationMemberInput,
  ) {
    await this.assertAdminOrOwner(actorUserId, input.organizationId);

    const targetUser = await this.prisma.user.findUnique({
      where: { id: input.userId },
    });
    if (!targetUser) {
      throw new NotFoundException(`User ${input.userId} not found`);
    }

    return this.prisma.definedOrganizationMember.upsert({
      where: {
        organizationId_userId: {
          organizationId: input.organizationId,
          userId: input.userId,
        },
      },
      create: {
        organizationId: input.organizationId,
        userId: input.userId,
        role: input.role ?? DefinedOrganizationRole.MEMBER,
      },
      update: {
        role: input.role ?? DefinedOrganizationRole.MEMBER,
      },
    });
  }

  async assertMember(userId: number, organizationId: number) {
    const membership = await this.prisma.definedOrganizationMember.findUnique({
      where: {
        organizationId_userId: { organizationId, userId },
      },
      include: { organization: true },
    });

    if (!membership || !membership.organization.active) {
      throw new ForbiddenException(
        'You do not have access to this organization workspace',
      );
    }

    return membership;
  }

  async assertAdminOrOwner(userId: number, organizationId: number) {
    const membership = await this.assertMember(userId, organizationId);
    if (
      membership.role !== DefinedOrganizationRole.OWNER &&
      membership.role !== DefinedOrganizationRole.ADMIN
    ) {
      throw new ForbiddenException('Organization admin access required');
    }
    return membership;
  }

  /** Resolve org from GraphQL arg or `x-defined-organization-id` header. */
  resolveOrganizationId(
    organizationIdArg?: number | null,
    headerValue?: string | string[] | null,
  ): number {
    if (organizationIdArg != null && organizationIdArg > 0) {
      return organizationIdArg;
    }

    const raw = Array.isArray(headerValue) ? headerValue[0] : headerValue;
    const parsed = Number(raw);
    if (raw && Number.isFinite(parsed) && parsed > 0) {
      return parsed;
    }

    throw new BadRequestException(
      'organizationId is required (GraphQL argument or x-defined-organization-id header)',
    );
  }
}
