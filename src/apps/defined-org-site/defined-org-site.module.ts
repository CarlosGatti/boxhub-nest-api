import { Module } from '@nestjs/common';
import { AuthModule } from '../../core/auth/auth.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { MailModule } from '../../core/services/providers/mail/mail.module';
import { DefinedOrganizationModule } from '../defined-organization/defined-organization.module';
import {
  V1GeoController,
  V1OrgCatalogAdminController,
  V1OrgFormsAdminController,
  V1OrgFormsPublicController,
  V1OrgGalleryAdminController,
  V1OrgGalleryPublicController,
} from './controllers/v1-org-site.controllers';
import { CatalogSanityService } from './services/catalog-sanity.service';
import { GalleryPublicService } from './services/gallery-public.service';
import { GalleryService } from './services/gallery.service';
import { GalleryUploadService } from './services/gallery-upload.service';
import { GeoService } from './services/geo.service';
import { OrgFormsService } from './services/org-forms.service';
import { OrgSiteContextService } from './services/org-site-context.service';

@Module({
  imports: [AuthModule, MailModule, DefinedOrganizationModule],
  controllers: [
    V1GeoController,
    V1OrgGalleryPublicController,
    V1OrgFormsPublicController,
    V1OrgGalleryAdminController,
    V1OrgFormsAdminController,
    V1OrgCatalogAdminController,
  ],
  providers: [
    PrismaService,
    OrgSiteContextService,
    GeoService,
    OrgFormsService,
    GalleryService,
    GalleryPublicService,
    GalleryUploadService,
    CatalogSanityService,
  ],
  exports: [OrgSiteContextService, GalleryService, OrgFormsService],
})
export class DefinedOrgSiteModule {}
