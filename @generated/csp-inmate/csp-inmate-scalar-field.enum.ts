import { registerEnumType } from '@nestjs/graphql';

export enum CspInmateScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    institutionalId = "institutionalId",
    firstName = "firstName",
    lastName = "lastName",
    recordStatus = "recordStatus",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    archivedAt = "archivedAt"
}


registerEnumType(CspInmateScalarFieldEnum, { name: 'CspInmateScalarFieldEnum', description: undefined })
