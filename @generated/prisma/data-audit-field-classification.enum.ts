import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditFieldClassification {
    PUBLIC = "PUBLIC",
    PERSONAL = "PERSONAL",
    INTERNAL = "INTERNAL",
    SENSITIVE = "SENSITIVE",
    SECURITY_RELEVANT = "SECURITY_RELEVANT",
    UNKNOWN = "UNKNOWN"
}


registerEnumType(DataAuditFieldClassification, { name: 'DataAuditFieldClassification', description: undefined })
