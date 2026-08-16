import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { DefinedOrganizationService } from '../../defined-organization/defined-organization.service';

@Injectable()
export class OrgSiteContextService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  async resolveOrganizationBySlug(slug: string) {
    const org = await this.prisma.definedOrganization.findFirst({
      where: { slug: slug.trim().toLowerCase(), active: true },
    });
    if (!org) {
      throw new NotFoundException(`Organization "${slug}" not found`);
    }
    return org;
  }

  async assertAdminBySlug(userId: number, slug: string) {
    const org = await this.resolveOrganizationBySlug(slug);
    await this.organizationService.assertAdminOrOwner(userId, org.id);
    return org;
  }
}
