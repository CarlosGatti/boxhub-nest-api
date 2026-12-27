import { registerEnumType } from '@nestjs/graphql';

export enum CspOperationsFacilityScalarFieldEnum {
    id = "id",
    code = "code",
    name = "name",
    timezone = "timezone",
    scheduleUnitId = "scheduleUnitId",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspOperationsFacilityScalarFieldEnum, { name: 'CspOperationsFacilityScalarFieldEnum', description: undefined })
