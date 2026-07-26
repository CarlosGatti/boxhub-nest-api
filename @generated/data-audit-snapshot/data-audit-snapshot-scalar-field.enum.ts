import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditSnapshotScalarFieldEnum {
    id = "id",
    auditRunId = "auditRunId",
    sourceEndpoint = "sourceEndpoint",
    sourceRecordId = "sourceRecordId",
    sourceRecordType = "sourceRecordType",
    payloadHash = "payloadHash",
    rawPayload = "rawPayload",
    fetchedAt = "fetchedAt",
    createdAt = "createdAt"
}


registerEnumType(DataAuditSnapshotScalarFieldEnum, { name: 'DataAuditSnapshotScalarFieldEnum', description: undefined })
