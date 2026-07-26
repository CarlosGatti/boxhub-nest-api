import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AuthModule } from '../../../core/auth/auth.module';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { DataAuditResolver } from './data-audit.resolver';
import { ContentInsightsService } from './services/content-insights.service';
import { DataAuditService } from './services/data-audit.service';
import { ProfileNormalizerService } from './services/profile-normalizer.service';
import { RequestPublicApiService } from './services/request-public-api.service';
import { SchemaAnalysisService } from './services/schema-analysis.service';

@Module({
  imports: [AuthModule, HttpModule],
  providers: [
    PrismaService,
    DataAuditResolver,
    DataAuditService,
    RequestPublicApiService,
    ProfileNormalizerService,
    SchemaAnalysisService,
    ContentInsightsService,
  ],
  exports: [DataAuditService],
})
export class DataAuditModule {}
