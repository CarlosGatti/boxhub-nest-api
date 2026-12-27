import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterAssignmentScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    positionId = "positionId",
    inmateId = "inmateId",
    status = "status",
    lockVersion = "lockVersion",
    voluntaryParticipationConfirmedAt = "voluntaryParticipationConfirmedAt",
    assignedAt = "assignedAt",
    endedAt = "endedAt",
    assignedByUserId = "assignedByUserId",
    endedByUserId = "endedByUserId",
    endReason = "endReason",
    administrativeNote = "administrativeNote",
    replacesAssignmentId = "replacesAssignmentId",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspPorterAssignmentScalarFieldEnum, { name: 'CspPorterAssignmentScalarFieldEnum', description: undefined })
