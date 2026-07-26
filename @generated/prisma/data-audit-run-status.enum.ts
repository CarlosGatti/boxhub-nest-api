import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditRunStatus {
    PENDING = "PENDING",
    RUNNING = "RUNNING",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED"
}


registerEnumType(DataAuditRunStatus, { name: 'DataAuditRunStatus', description: undefined })
