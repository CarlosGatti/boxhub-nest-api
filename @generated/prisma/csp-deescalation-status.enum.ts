import { registerEnumType } from '@nestjs/graphql';

export enum CspDeescalationStatus {
    REQUESTED = "REQUESTED",
    PENDING_REVIEW = "PENDING_REVIEW",
    WAITING = "WAITING",
    APPROVED = "APPROVED",
    IN_PROGRESS = "IN_PROGRESS",
    PENDING_HANDOFF = "PENDING_HANDOFF",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED",
    REFERRED = "REFERRED"
}


registerEnumType(CspDeescalationStatus, { name: 'CspDeescalationStatus', description: undefined })
