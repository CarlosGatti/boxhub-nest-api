import { Module } from '@nestjs/common';
import { AuthModule } from '../../core/auth/auth.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { DefinedOrganizationModule } from '../defined-organization/defined-organization.module';
import { InstagramIntegrationController } from './controllers/instagram-integration.controller';
import { InstagramPublicController } from './controllers/instagram-public.controller';
import { DefinedAppHttpGuard } from './guards/defined-app-http.guard';
import { InstagramFeedService } from './services/instagram-feed.service';
import { InstagramManualItemsService } from './services/instagram-manual-items.service';
import { InstagramPublicService } from './services/instagram-public.service';

@Module({
  imports: [AuthModule, DefinedOrganizationModule],
  controllers: [InstagramIntegrationController, InstagramPublicController],
  providers: [
    PrismaService,
    DefinedAppHttpGuard,
    InstagramFeedService,
    InstagramManualItemsService,
    InstagramPublicService,
  ],
  exports: [InstagramFeedService, InstagramPublicService],
})
export class DefinedInstagramModule {}
