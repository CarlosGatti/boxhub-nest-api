import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleEmployeeScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    employeeNumber = "employeeNumber",
    badgeId = "badgeId",
    positionCode = "positionCode",
    displayName = "displayName",
    teamId = "teamId",
    active = "active"
}


registerEnumType(CspScheduleEmployeeScalarFieldEnum, { name: 'CspScheduleEmployeeScalarFieldEnum', description: undefined })
