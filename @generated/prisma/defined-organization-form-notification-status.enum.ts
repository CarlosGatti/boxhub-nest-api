import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationFormNotificationStatus {
    PENDING = "PENDING",
    SENT = "SENT",
    FAILED = "FAILED"
}


registerEnumType(DefinedOrganizationFormNotificationStatus, { name: 'DefinedOrganizationFormNotificationStatus', description: undefined })
