import { registerEnumType } from '@nestjs/graphql';

export enum CspDisplayProfileScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    code = "code",
    name = "name",
    theme = "theme",
    timezone = "timezone",
    refreshSeconds = "refreshSeconds",
    privacyMode = "privacyMode",
    active = "active",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspDisplayProfileScalarFieldEnum, { name: 'CspDisplayProfileScalarFieldEnum', description: undefined })
