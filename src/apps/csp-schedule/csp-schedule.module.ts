import { Module } from '@nestjs/common';
import './csp-schedule-graphql.enums';
import { PrismaService } from '../../core/prisma/prisma.service';
import { CspScheduleAccessService } from './csp-schedule-access.service';
import { CspScheduleResolver } from './csp-schedule.resolver';
import { CspScheduleService } from './csp-schedule.service';

@Module({
  providers: [
    PrismaService,
    CspScheduleAccessService,
    CspScheduleService,
    CspScheduleResolver,
  ],
})
export class CspScheduleModule {}