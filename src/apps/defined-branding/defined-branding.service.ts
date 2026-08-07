import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DefinedBrandingAssetType,
  DefinedBrandingProjectStatus,
  DefinedBrandingSectionType,
  LogAction,
  Prisma,
} from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';
import { createLog } from '../../core/services/create-log';
import { CreateDefinedBrandingAssetInput } from './dto/create-defined-branding-asset.input';
import { CreateDefinedBrandingProjectInput } from './dto/create-defined-branding-project.input';
import { CreateDefinedBrandingSectionInput } from './dto/create-defined-branding-section.input';
import { ReorderDefinedBrandingSectionsInput } from './dto/reorder-defined-branding-sections.input';
import { UpdateDefinedBrandingAssetInput } from './dto/update-defined-branding-asset.input';
import { UpdateDefinedBrandingProjectInput } from './dto/update-defined-branding-project.input';
import { UpdateDefinedBrandingProjectVisibilityInput } from './dto/update-defined-branding-project-visibility.input';
import { UpdateDefinedBrandingSectionInput } from './dto/update-defined-branding-section.input';
import { DefinedPublicBrandingProject } from './types/defined-public-branding-project.type';

const BRANDING_INCLUDE = {
  sections: { orderBy: { order: 'asc' as const } },
  assets: { orderBy: { order: 'asc' as const } },
};

const BRANDING_PUBLIC_INCLUDE = {
  ...BRANDING_INCLUDE,
  client: true,
  project: true,
};

type BrandingPublicEntity = Prisma.DefinedBrandingProjectGetPayload<{
  include: typeof BRANDING_PUBLIC_INCLUDE;
}>;

const PUBLIC_VISIBLE_STATUSES: DefinedBrandingProjectStatus[] = [
  DefinedBrandingProjectStatus.ACTIVE,
  DefinedBrandingProjectStatus.COMPLETED,
];

@Injectable()
export class DefinedBrandingService {
  constructor(private readonly prisma: PrismaService) {}

  async listBrandingProjects(
    organizationId: number,
    clientId?: number,
    projectId?: number,
    status?: DefinedBrandingProjectStatus,
  ) {
    return this.prisma.definedBrandingProject.findMany({
      where: {
        client: { organizationId },
        clientId,
        projectId,
        status,
      },
      include: BRANDING_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
  }

  async getBrandingProject(organizationId: number, id: number) {
    return this.ensureBrandingProjectInOrg(id, organizationId);
  }

  async getBrandingProjectBySlug(organizationId: number, slug: string) {
    const normalizedSlug = slug?.trim();
    if (!normalizedSlug) {
      throw new BadRequestException('slug is required');
    }
    const project = await this.prisma.definedBrandingProject.findFirst({
      where: { slug: normalizedSlug, client: { organizationId } },
      include: BRANDING_INCLUDE,
    });
    if (!project) {
      throw new NotFoundException(`Defined branding project slug "${slug}" not found`);
    }
    return project;
  }

  async getBrandingProjectsByClient(organizationId: number, clientId: number) {
    await this.ensureClientInOrg(clientId, organizationId, this.prisma);
    return this.prisma.definedBrandingProject.findMany({
      where: { clientId, client: { organizationId } },
      include: BRANDING_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
  }

  async getBrandingProjectsByProject(organizationId: number, projectId: number) {
    await this.ensureProjectInOrg(projectId, organizationId, this.prisma);
    return this.prisma.definedBrandingProject.findMany({
      where: { projectId, client: { organizationId } },
      include: BRANDING_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
  }

  async createBrandingProject(
    organizationId: number,
    input: CreateDefinedBrandingProjectInput,
    userId?: number,
  ) {
    return this.prisma.$transaction(async (tx) => {
      await this.ensureClientInOrg(input.clientId, organizationId, tx);
      if (input.projectId) {
        const project = await this.ensureProjectInOrg(
          input.projectId,
          organizationId,
          tx,
        );
        if (project.clientId !== input.clientId) {
          throw new BadRequestException(
            'Defined project must belong to the selected client',
          );
        }
      }

      const project = await tx.definedBrandingProject.create({
        data: {
          clientId: input.clientId,
          projectId: input.projectId,
          title: input.title,
          slug: input.slug.trim(),
          description: input.description,
          concept: input.concept,
          status: input.status ?? DefinedBrandingProjectStatus.DRAFT,
          isPublic: input.isPublic ?? false,
          publishedAt: input.publishedAt,
          isFeatured: input.isFeatured ?? false,
          coverImageUrl: input.coverImageUrl,
          brandManualPdfUrl: input.brandManualPdfUrl,
          sourcePdfFileName: input.sourcePdfFileName,
          metadata: input.metadata as Prisma.InputJsonValue | undefined,
        },
        include: BRANDING_INCLUDE,
      });

      await createLog({
        action: LogAction.CUSTOM_ACTION,
        userId,
        details: 'Defined branding project created',
        route: 'createDefinedBrandingProject',
        metadata: {
          brandingProjectId: project.id,
          clientId: project.clientId,
          projectId: project.projectId,
        },
      });

      return project;
    });
  }

  async updateBrandingProject(
    organizationId: number,
    id: number,
    input: UpdateDefinedBrandingProjectInput,
    userId?: number,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await this.ensureBrandingProjectInOrg(id, organizationId, tx);
      const nextClientId = input.clientId ?? existing.clientId;
      const nextProjectId = input.projectId ?? existing.projectId;

      if (input.clientId) {
        await this.ensureClientInOrg(input.clientId, organizationId, tx);
      }
      if (nextProjectId) {
        const project = await this.ensureProjectInOrg(
          nextProjectId,
          organizationId,
          tx,
        );
        if (project.clientId !== nextClientId) {
          throw new BadRequestException(
            'Defined project must belong to the selected client',
          );
        }
      }

      const project = await tx.definedBrandingProject.update({
        where: { id },
        data: {
          clientId: input.clientId,
          projectId: input.projectId,
          title: input.title,
          slug: input.slug?.trim(),
          description: input.description,
          concept: input.concept,
          status: input.status,
          isPublic: input.isPublic,
          publishedAt: input.publishedAt,
          isFeatured: input.isFeatured,
          coverImageUrl: input.coverImageUrl,
          brandManualPdfUrl: input.brandManualPdfUrl,
          sourcePdfFileName: input.sourcePdfFileName,
          metadata: input.metadata as Prisma.InputJsonValue | undefined,
        },
        include: BRANDING_INCLUDE,
      });

      await createLog({
        action: LogAction.CUSTOM_ACTION,
        userId,
        details: 'Defined branding project updated',
        route: 'updateDefinedBrandingProject',
        metadata: { brandingProjectId: project.id },
      });

      return project;
    });
  }

  async updateBrandingProjectVisibility(
    organizationId: number,
    id: number,
    input: UpdateDefinedBrandingProjectVisibilityInput,
    userId?: number,
  ) {
    const existing = await this.ensureBrandingProjectInOrg(id, organizationId);
    const project = await this.prisma.definedBrandingProject.update({
      where: { id },
      data: {
        isPublic: input.isPublic,
        publishedAt: input.isPublic
          ? input.publishedAt ?? existing.publishedAt ?? new Date()
          : null,
        isFeatured: input.isFeatured,
      },
      include: BRANDING_INCLUDE,
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding project visibility updated',
      route: 'updateDefinedBrandingProjectVisibility',
      metadata: {
        brandingProjectId: id,
        isPublic: project.isPublic,
        isFeatured: project.isFeatured,
      },
    });

    return project;
  }

  async archiveBrandingProject(organizationId: number, id: number, userId?: number) {
    await this.ensureBrandingProjectInOrg(id, organizationId);
    const project = await this.prisma.definedBrandingProject.update({
      where: { id },
      data: { status: DefinedBrandingProjectStatus.ARCHIVED },
      include: BRANDING_INCLUDE,
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding project archived',
      route: 'archiveDefinedBrandingProject',
      metadata: { brandingProjectId: project.id },
    });

    return project;
  }

  async deleteBrandingProject(organizationId: number, id: number) {
    await this.ensureBrandingProjectInOrg(id, organizationId);
    await this.prisma.definedBrandingProject.delete({ where: { id } });
    return true;
  }

  async createBrandingSection(
    organizationId: number,
    input: CreateDefinedBrandingSectionInput,
    userId?: number,
  ) {
    await this.ensureBrandingProjectInOrg(input.brandingProjectId, organizationId);
    const section = await this.prisma.definedBrandingSection.create({
      data: {
        brandingProjectId: input.brandingProjectId,
        type: input.type as DefinedBrandingSectionType,
        title: input.title,
        body: input.body,
        contentJson: input.contentJson as Prisma.InputJsonValue | undefined,
        order: input.order ?? 0,
      },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding section created',
      route: 'createDefinedBrandingSection',
      metadata: {
        brandingProjectId: input.brandingProjectId,
        sectionId: section.id,
      },
    });

    return section;
  }

  async updateBrandingSection(
    organizationId: number,
    id: number,
    input: UpdateDefinedBrandingSectionInput,
    userId?: number,
  ) {
    const section = await this.ensureBrandingSectionInOrg(id, organizationId);
    const updated = await this.prisma.definedBrandingSection.update({
      where: { id },
      data: {
        type: input.type as DefinedBrandingSectionType | undefined,
        title: input.title,
        body: input.body,
        contentJson: input.contentJson as Prisma.InputJsonValue | undefined,
        order: input.order,
      },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding section updated',
      route: 'updateDefinedBrandingSection',
      metadata: {
        brandingProjectId: section.brandingProjectId,
        sectionId: id,
      },
    });

    return updated;
  }

  async reorderBrandingSections(
    organizationId: number,
    input: ReorderDefinedBrandingSectionsInput,
    userId?: number,
  ) {
    await this.ensureBrandingProjectInOrg(input.brandingProjectId, organizationId);

    const sectionIds = input.items.map((item) => item.id);
    const existingSections = await this.prisma.definedBrandingSection.findMany({
      where: {
        id: { in: sectionIds },
        brandingProjectId: input.brandingProjectId,
      },
      select: { id: true },
    });

    if (existingSections.length !== sectionIds.length) {
      throw new BadRequestException(
        'One or more sections do not belong to the informed branding project',
      );
    }

    await this.prisma.$transaction(
      input.items.map((item) =>
        this.prisma.definedBrandingSection.update({
          where: { id: item.id },
          data: { order: item.order },
        }),
      ),
    );

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding sections reordered',
      route: 'reorderDefinedBrandingSections',
      metadata: {
        brandingProjectId: input.brandingProjectId,
        count: input.items.length,
      },
    });

    return this.prisma.definedBrandingSection.findMany({
      where: { brandingProjectId: input.brandingProjectId },
      orderBy: { order: 'asc' },
    });
  }

  async deleteBrandingSection(organizationId: number, id: number) {
    await this.ensureBrandingSectionInOrg(id, organizationId);
    await this.prisma.definedBrandingSection.delete({ where: { id } });
    return true;
  }

  async createBrandingAsset(
    organizationId: number,
    input: CreateDefinedBrandingAssetInput,
    userId?: number,
  ) {
    await this.ensureBrandingProjectInOrg(input.brandingProjectId, organizationId);
    const asset = await this.prisma.definedBrandingAsset.create({
      data: {
        brandingProjectId: input.brandingProjectId,
        type: input.type as DefinedBrandingAssetType,
        name: input.name,
        fileUrl: input.fileUrl,
        fileName: input.fileName,
        mimeType: input.mimeType,
        notes: input.notes,
        metadata: input.metadata as Prisma.InputJsonValue | undefined,
        order: input.order ?? 0,
      },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding asset created',
      route: 'createDefinedBrandingAsset',
      metadata: {
        brandingProjectId: input.brandingProjectId,
        assetId: asset.id,
      },
    });

    return asset;
  }

  async updateBrandingAsset(
    organizationId: number,
    id: number,
    input: UpdateDefinedBrandingAssetInput,
    userId?: number,
  ) {
    const asset = await this.ensureBrandingAssetInOrg(id, organizationId);
    const updated = await this.prisma.definedBrandingAsset.update({
      where: { id },
      data: {
        type: input.type as DefinedBrandingAssetType | undefined,
        name: input.name,
        fileUrl: input.fileUrl,
        fileName: input.fileName,
        mimeType: input.mimeType,
        notes: input.notes,
        metadata: input.metadata as Prisma.InputJsonValue | undefined,
        order: input.order,
      },
    });

    await createLog({
      action: LogAction.CUSTOM_ACTION,
      userId,
      details: 'Defined branding asset updated',
      route: 'updateDefinedBrandingAsset',
      metadata: {
        brandingProjectId: asset.brandingProjectId,
        assetId: id,
      },
    });

    return updated;
  }

  async deleteBrandingAsset(organizationId: number, id: number) {
    await this.ensureBrandingAssetInOrg(id, organizationId);
    await this.prisma.definedBrandingAsset.delete({ where: { id } });
    return true;
  }

  async listPublicBrandingProjects(
    status?: DefinedBrandingProjectStatus,
    featuredOnly = false,
    take = 24,
    skip = 0,
    organizationSlug?: string,
  ): Promise<DefinedPublicBrandingProject[]> {
    if (status && !PUBLIC_VISIBLE_STATUSES.includes(status)) {
      throw new BadRequestException('Status is not publicly visible');
    }

    const normalizedTake = Math.min(Math.max(take, 1), 100);
    const normalizedSkip = Math.max(skip, 0);
    const orgSlug = organizationSlug?.trim() || null;

    const projects = await this.prisma.definedBrandingProject.findMany({
      where: {
        isPublic: true,
        status: status ?? { in: PUBLIC_VISIBLE_STATUSES },
        ...(featuredOnly ? { isFeatured: true } : {}),
        ...(orgSlug
          ? { client: { organization: { slug: orgSlug, active: true } } }
          : {}),
      },
      include: BRANDING_PUBLIC_INCLUDE,
      orderBy: [
        { isFeatured: 'desc' },
        { publishedAt: 'desc' },
        { updatedAt: 'desc' },
      ],
      take: normalizedTake,
      skip: normalizedSkip,
    });

    return projects.map((project) => this.toPublicBrandingProject(project));
  }

  async getPublicBrandingProjectBySlug(
    slug: string,
    organizationSlug?: string,
  ): Promise<DefinedPublicBrandingProject | null> {
    const normalizedSlug = slug?.trim();
    if (!normalizedSlug) {
      throw new BadRequestException('slug is required');
    }

    const orgSlug = organizationSlug?.trim() || null;

    const project = await this.prisma.definedBrandingProject.findFirst({
      where: {
        slug: normalizedSlug,
        ...(orgSlug
          ? { client: { organization: { slug: orgSlug, active: true } } }
          : {}),
      },
      include: BRANDING_PUBLIC_INCLUDE,
    });

    if (!project) {
      return null;
    }

    if (!project.isPublic || !PUBLIC_VISIBLE_STATUSES.includes(project.status)) {
      return null;
    }

    return this.toPublicBrandingProject(project);
  }

  private async ensureBrandingProjectInOrg(
    id: number,
    organizationId: number,
    tx: PrismaService | Prisma.TransactionClient = this.prisma,
  ) {
    const project = await tx.definedBrandingProject.findFirst({
      where: { id, client: { organizationId } },
      include: BRANDING_INCLUDE,
    });
    if (!project) {
      throw new NotFoundException(`Defined branding project ${id} not found`);
    }
    return project;
  }

  private async ensureBrandingSectionInOrg(id: number, organizationId: number) {
    const section = await this.prisma.definedBrandingSection.findFirst({
      where: { id, brandingProject: { client: { organizationId } } },
    });
    if (!section) {
      throw new NotFoundException(`Defined branding section ${id} not found`);
    }
    return section;
  }

  private async ensureBrandingAssetInOrg(id: number, organizationId: number) {
    const asset = await this.prisma.definedBrandingAsset.findFirst({
      where: { id, brandingProject: { client: { organizationId } } },
    });
    if (!asset) {
      throw new NotFoundException(`Defined branding asset ${id} not found`);
    }
    return asset;
  }

  private async ensureClientInOrg(
    clientId: number,
    organizationId: number,
    tx: Prisma.TransactionClient | PrismaService,
  ) {
    const client = await tx.definedClient.findFirst({
      where: { id: clientId, organizationId },
    });
    if (!client) {
      throw new NotFoundException(`Defined client ${clientId} not found`);
    }
    return client;
  }

  private async ensureProjectInOrg(
    projectId: number,
    organizationId: number,
    tx: Prisma.TransactionClient | PrismaService,
  ) {
    const project = await tx.definedProject.findFirst({
      where: { id: projectId, client: { organizationId } },
    });
    if (!project) {
      throw new NotFoundException(`Defined project ${projectId} not found`);
    }
    return project;
  }

  private toPublicBrandingProject(
    project: BrandingPublicEntity,
  ): DefinedPublicBrandingProject {
    return {
      id: project.id,
      title: project.title,
      slug: project.slug,
      description: project.description,
      concept: project.concept,
      status: project.status,
      coverImageUrl: project.coverImageUrl,
      brandManualPdfUrl: project.brandManualPdfUrl,
      sourcePdfFileName: project.sourcePdfFileName,
      publishedAt: project.publishedAt,
      isFeatured: project.isFeatured,
      clientDisplayName:
        project.client.companyName ||
        project.client.contactName ||
        project.client.email ||
        null,
      projectName: project.project?.name ?? null,
      sections: project.sections
        .sort((a, b) => a.order - b.order)
        .map((section) => ({
          id: section.id,
          type: section.type,
          title: section.title,
          body: section.body,
          contentJson: section.contentJson,
          order: section.order,
        })),
      assets: project.assets
        .sort((a, b) => a.order - b.order)
        .map((asset) => ({
          id: asset.id,
          type: asset.type,
          name: asset.name,
          fileUrl: asset.fileUrl,
          fileName: asset.fileName,
          mimeType: asset.mimeType,
          order: asset.order,
        })),
      updatedAt: project.updatedAt,
    };
  }
}
