import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterAssignmentEventScalarFieldEnum {
    id = "id",
    assignmentId = "assignmentId",
    eventType = "eventType",
    previousStatus = "previousStatus",
    newStatus = "newStatus",
    actorUserId = "actorUserId",
    occurredAt = "occurredAt",
    reason = "reason",
    administrativeNote = "administrativeNote"
}


registerEnumType(CspPorterAssignmentEventScalarFieldEnum, { name: 'CspPorterAssignmentEventScalarFieldEnum', description: undefined })
