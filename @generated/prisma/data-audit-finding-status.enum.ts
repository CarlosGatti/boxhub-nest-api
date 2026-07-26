import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditFindingStatus {
    OPEN = "OPEN",
    REVIEWED = "REVIEWED",
    ACCEPTED_RISK = "ACCEPTED_RISK",
    FALSE_POSITIVE = "FALSE_POSITIVE",
    FIXED = "FIXED"
}


registerEnumType(DataAuditFindingStatus, { name: 'DataAuditFindingStatus', description: undefined })
