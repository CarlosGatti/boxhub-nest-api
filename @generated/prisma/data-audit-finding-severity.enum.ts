import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditFindingSeverity {
    INFO = "INFO",
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH",
    CRITICAL = "CRITICAL"
}


registerEnumType(DataAuditFindingSeverity, { name: 'DataAuditFindingSeverity', description: undefined })
