import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterWorkCalendarScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    label = "label",
    timezone = "timezone",
    configuredWorkdays = "configuredWorkdays",
    active = "active",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspPorterWorkCalendarScalarFieldEnum, { name: 'CspPorterWorkCalendarScalarFieldEnum', description: undefined })
