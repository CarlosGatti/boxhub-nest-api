import { Module } from '@nestjs/common';
import { AuthModule } from '../../core/auth/auth.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { DefinedOrganizationModule } from '../defined-organization/defined-organization.module';
import { DefinedProposalsPublicResolver } from './defined-proposals-public.resolver';
import { DefinedProposalsResolver } from './defined-proposals.resolver';
import { DefinedProposalsService } from './defined-proposals.service';

@Module({
  imports: [AuthModule, DefinedOrganizationModule],
  providers: [
    DefinedProposalsService,
    DefinedProposalsResolver,
    DefinedProposalsPublicResolver,
    PrismaService,
  ],
  exports: [DefinedProposalsService],
})
export class DefinedProposalsModule {}
