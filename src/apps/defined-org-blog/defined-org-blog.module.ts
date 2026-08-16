import { Module } from '@nestjs/common';
import { AuthModule } from '../../core/auth/auth.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { DefinedOrganizationModule } from '../defined-organization/defined-organization.module';
import { DefinedOrgBlogPublicController } from './defined-org-blog-public.controller';
import { DefinedOrgBlogPublicService } from './defined-org-blog-public.service';
import { DefinedOrgBlogResolver } from './defined-org-blog.resolver';
import { DefinedOrgBlogService } from './defined-org-blog.service';

@Module({
  imports: [AuthModule, DefinedOrganizationModule],
  controllers: [DefinedOrgBlogPublicController],
  providers: [
    PrismaService,
    DefinedOrgBlogService,
    DefinedOrgBlogPublicService,
    DefinedOrgBlogResolver,
  ],
  exports: [DefinedOrgBlogService, DefinedOrgBlogPublicService],
})
export class DefinedOrgBlogModule {}
