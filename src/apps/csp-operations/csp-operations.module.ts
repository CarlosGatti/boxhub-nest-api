import { Module } from '@nestjs/common';
import './csp-operations-graphql.enums';
import { AuthModule } from '../../core/auth/auth.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { CspFacilityAccessService } from './csp-facility-access.service';
import { CspOperationsAuditService } from './csp-operations-audit.service';
import { CspOperationsService } from './csp-operations.service';
import { CspOperationsResolver } from './csp-operations.resolver';
import { CspDisplayBoardResolver } from './csp-display-board.resolver';
import { PortersModule } from './porters/porters.module';

@Module({
  imports: [AuthModule, PortersModule],
  providers: [
    PrismaService,
    CspFacilityAccessService,
    CspOperationsAuditService,
    CspOperationsService,
    CspOperationsResolver,
    CspDisplayBoardResolver,
  ],
})
export class CspOperationsModule {}