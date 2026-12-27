import { registerEnumType } from '@nestjs/graphql';

export enum CspDeescalationRequestEventScalarFieldEnum {
    id = "id",
    requestId = "requestId",
    fromStatus = "fromStatus",
    toStatus = "toStatus",
    actorUserId = "actorUserId",
    occurredAt = "occurredAt",
    note = "note"
}


registerEnumType(CspDeescalationRequestEventScalarFieldEnum, { name: 'CspDeescalationRequestEventScalarFieldEnum', description: undefined })
