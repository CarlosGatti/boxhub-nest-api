import { registerEnumType } from '@nestjs/graphql';

export enum CspOperationsAuditEventScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    actorUserId = "actorUserId",
    action = "action",
    payload = "payload",
    createdAt = "createdAt"
}


registerEnumType(CspOperationsAuditEventScalarFieldEnum, { name: 'CspOperationsAuditEventScalarFieldEnum', description: undefined })
