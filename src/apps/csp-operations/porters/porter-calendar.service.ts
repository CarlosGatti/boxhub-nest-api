import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { PrismaService } from '../../../core/prisma/prisma.service';
import { CspOperationsAuditService } from '../csp-operations-audit.service';
import { CspFacilityAccessService } from '../csp-facility-access.service';
import { CspFacilityScopeInput } from '../dto/csp-operations.inputs';
import {
  CspUpsertPorterCalendarExceptionInput,
  CspUpsertPorterWorkCalendarInput,
} from './dto/porter.inputs';
import { isPorterWorkday } from './utils/porter-calendar-day.util';

dayjs.extend(utc);
dayjs.extend(timezone);

@Injectable()
export class PorterCalendarService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: CspFacilityAccessService,
    private readonly audit: CspOperationsAuditService,
  ) {}

  async workCalendar(userId: number, input: CspFacilityScopeInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterRead(ctx);
    const cal = await this.prisma.cspPorterWorkCalendar.findFirst({
      where: { facilityId: ctx.facilityId, active: true },
      orderBy: { updatedAt: 'desc' },
      include: { exceptions: { orderBy: { date: 'asc' } } },
    });
    if (!cal) {
      return null;
    }
    return this.mapCalendar(cal, ctx.timezone);
  }

  async upsertCalendar(userId: number, input: CspUpsertPorterWorkCalendarInput) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterCalendarWrite(ctx);
    const tz = input.timezone ?? ctx.timezone;
    const data = {
      label: input.label,
      timezone: tz,
      configuredWorkdays: input.configuredWorkdays as Prisma.InputJsonValue,
      active: input.active ?? true,
    };
    let cal;
    if (input.id) {
      cal = await this.prisma.cspPorterWorkCalendar.update({
        where: { id: input.id },
        data,
        include: { exceptions: true },
      });
    } else {
      if (data.active) {
        await this.prisma.cspPorterWorkCalendar.updateMany({
          where: { facilityId: ctx.facilityId, active: true },
          data: { active: false },
        });
      }
      cal = await this.prisma.cspPorterWorkCalendar.create({
        data: { facilityId: ctx.facilityId, ...data },
        include: { exceptions: true },
      });
    }
    await this.audit.log(ctx.facilityId, userId, 'PORTER_CALENDAR_UPSERT', {
      calendarId: cal.id,
    });
    return this.mapCalendar(cal, tz);
  }

  async upsertException(
    userId: number,
    input: CspUpsertPorterCalendarExceptionInput,
  ) {
    const ctx = await this.access.resolveAccess(userId, input.facilityCode);
    this.access.assertPorterCalendarWrite(ctx);
    const cal = await this.prisma.cspPorterWorkCalendar.findFirst({
      where: { id: input.calendarId, facilityId: ctx.facilityId },
    });
    if (!cal) throw new NotFoundException('Calendar not found');
    const row = await this.prisma.cspPorterCalendarException.upsert({
      where: {
        calendarId_date: { calendarId: cal.id, date: input.date },
      },
      update: {
        exceptionType: input.exceptionType,
        reason: input.reason,
      },
      create: {
        calendarId: cal.id,
        date: input.date,
        exceptionType: input.exceptionType,
        reason: input.reason,
        createdByUserId: userId,
      },
    });
    await this.audit.log(ctx.facilityId, userId, 'PORTER_CALENDAR_EXCEPTION', {
      exceptionId: row.id,
    });
    return this.workCalendar(userId, input);
  }

  private mapCalendar(
    cal: {
      id: string;
      label: string;
      timezone: string;
      configuredWorkdays: unknown;
      active: boolean;
      exceptions: Array<{
        id: string;
        date: Date;
        exceptionType: string;
        reason: string | null;
      }>;
    },
    facilityTz: string,
  ) {
    const tz = cal.timezone || facilityTz;
    const today = dayjs().tz(tz);
    const isoDow = today.day() === 0 ? 7 : today.day();
    const workdays = Array.isArray(cal.configuredWorkdays)
      ? (cal.configuredWorkdays as number[])
      : [];
    const todayKey = today.format('YYYY-MM-DD');
    const exToday = cal.exceptions.find(
      (e) => dayjs(e.date).format('YYYY-MM-DD') === todayKey,
    );
    const isWorkdayToday = isPorterWorkday(
      isoDow,
      workdays,
      exToday?.exceptionType,
    );
    return {
      id: cal.id,
      label: cal.label,
      timezone: tz,
      configuredWorkdays: cal.configuredWorkdays,
      active: cal.active,
      isWorkdayToday,
      exceptions: cal.exceptions.map((e) => ({
        id: e.id,
        date: e.date,
        exceptionType: e.exceptionType,
        reason: e.reason,
      })),
    };
  }
}