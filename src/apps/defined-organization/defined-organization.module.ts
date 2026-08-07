import { Module } from '@nestjs/common';
import { AuthModule } from '../../core/auth/auth.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { DefinedOrganizationResolver } from './defined-organization.resolver';
import { DefinedOrganizationService } from './defined-organization.service';

@Module({
  imports: [AuthModule],
  providers: [
    PrismaService,
    DefinedOrganizationService,
    DefinedOrganizationResolver,
  ],
  exports: [DefinedOrganizationService],
})
export class DefinedOrganizationModule {}
