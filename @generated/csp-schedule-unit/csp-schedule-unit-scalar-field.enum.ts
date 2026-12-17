import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleUnitScalarFieldEnum {
    id = "id",
    code = "code",
    name = "name",
    timezone = "timezone",
    allowAdjacentShifts = "allowAdjacentShifts",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspScheduleUnitScalarFieldEnum, { name: 'CspScheduleUnitScalarFieldEnum', description: undefined })
