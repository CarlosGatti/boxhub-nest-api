import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleUnitMemberScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    userId = "userId",
    role = "role",
    employeeId = "employeeId",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspScheduleUnitMemberScalarFieldEnum, { name: 'CspScheduleUnitMemberScalarFieldEnum', description: undefined })
