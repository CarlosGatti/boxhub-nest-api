import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditShareScalarFieldEnum {
    id = "id",
    auditRunId = "auditRunId",
    token = "token",
    title = "title",
    recipientName = "recipientName",
    personalMessage = "personalMessage",
    inviteCtaLabel = "inviteCtaLabel",
    invitePath = "invitePath",
    reportPayload = "reportPayload",
    createdByUserId = "createdByUserId",
    viewCount = "viewCount",
    lastViewedAt = "lastViewedAt",
    expiresAt = "expiresAt",
    revokedAt = "revokedAt",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DataAuditShareScalarFieldEnum, { name: 'DataAuditShareScalarFieldEnum', description: undefined })
