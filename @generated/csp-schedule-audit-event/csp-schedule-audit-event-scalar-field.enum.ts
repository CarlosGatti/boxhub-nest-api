import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleAuditEventScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    revisionId = "revisionId",
    actorUserId = "actorUserId",
    action = "action",
    payload = "payload",
    createdAt = "createdAt"
}


registerEnumType(CspScheduleAuditEventScalarFieldEnum, { name: 'CspScheduleAuditEventScalarFieldEnum', description: undefined })
