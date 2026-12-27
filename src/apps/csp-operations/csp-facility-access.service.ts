import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CspFacilityRole } from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';

export type FacilityAccessContext = {
  facilityId: string;
  facilityCode: string;
  timezone: string;
  scheduleUnitId: string | null;
  role: CspFacilityRole;
  userId: number;
};

@Injectable()
export class CspFacilityAccessService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveAccess(
    userId: number,
    facilityCode: string,
  ): Promise<FacilityAccessContext> {
    const facility = await this.prisma.cspOperationsFacility.findUnique({
      where: { code: facilityCode },
    });
    if (!facility) {
      throw new NotFoundException(`Facility not found: ${facilityCode}`);
    }
    const member = await this.prisma.cspFacilityMember.findUnique({
      where: { facilityId_userId: { facilityId: facility.id, userId } },
    });
    if (!member) {
      throw new ForbiddenException('No access to this facility');
    }
    return {
      facilityId: facility.id,
      facilityCode: facility.code,
      timezone: facility.timezone,
      scheduleUnitId: facility.scheduleUnitId,
      role: member.role,
      userId,
    };
  }

  assertHousingRead(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.HOUSING_ADMIN,
      CspFacilityRole.HOUSING_VIEWER,
      CspFacilityRole.DEESCALATION_COORDINATOR,
      CspFacilityRole.DEESCALATION_VIEWER,
    ]);
  }

  assertHousingWrite(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.HOUSING_ADMIN,
    ]);
  }

  assertDeescalationRead(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.DEESCALATION_COORDINATOR,
      CspFacilityRole.DEESCALATION_VIEWER,
    ]);
  }

  assertDeescalationWrite(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.DEESCALATION_COORDINATOR,
    ]);
  }

  assertDisplayManage(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.DISPLAY_OPERATOR,
    ]);
  }

  assertPorterRead(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.PORTER_COORDINATOR,
      CspFacilityRole.PORTER_VIEWER,
    ]);
  }

  assertPorterPositionsWrite(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.PORTER_COORDINATOR,
    ]);
  }

  assertPorterAssignmentWrite(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.PORTER_COORDINATOR,
    ]);
  }

  assertPorterCalendarWrite(access: FacilityAccessContext): void {
    this.assertOneOf(access.role, [
      CspFacilityRole.FACILITY_ADMIN,
      CspFacilityRole.PORTER_COORDINATOR,
    ]);
  }

  private assertOneOf(role: CspFacilityRole, allowed: CspFacilityRole[]): void {
    if (!allowed.includes(role)) {
      throw new ForbiddenException('Insufficient facility permission');
    }
  }
}