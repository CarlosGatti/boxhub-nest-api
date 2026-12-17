import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleUnitRole {
    UNIT_ADMIN = "UNIT_ADMIN",
    SCHEDULER = "SCHEDULER",
    VIEWER = "VIEWER",
    EMPLOYEE = "EMPLOYEE"
}


registerEnumType(CspScheduleUnitRole, { name: 'CspScheduleUnitRole', description: undefined })
