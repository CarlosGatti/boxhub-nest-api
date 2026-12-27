import { Module } from '@nestjs/common';
import { AuthModule } from '../../../core/auth/auth.module';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { CspFacilityAccessService } from '../csp-facility-access.service';
import { CspOperationsAuditService } from '../csp-operations-audit.service';
import { PorterAssignmentService } from './porter-assignment.service';
import { PorterCalendarService } from './porter-calendar.service';
import { PortersResolver } from './porters.resolver';
import { PortersService } from './porters.service';

@Module({
  imports: [AuthModule],
  providers: [
    PrismaService,
    CspFacilityAccessService,
    CspOperationsAuditService,
    PortersService,
    PorterAssignmentService,
    PorterCalendarService,
    PortersResolver,
  ],
})
export class PortersModule {}