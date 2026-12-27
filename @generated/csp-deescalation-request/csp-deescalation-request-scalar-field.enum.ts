import { registerEnumType } from '@nestjs/graphql';

export enum CspDeescalationRequestScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    publicId = "publicId",
    inmateId = "inmateId",
    status = "status",
    lockVersion = "lockVersion",
    requestedAt = "requestedAt",
    requestedByUserId = "requestedByUserId",
    assignedTeamLabel = "assignedTeamLabel",
    reviewedAt = "reviewedAt",
    completedAt = "completedAt",
    administrativeNote = "administrativeNote",
    createdShiftCode = "createdShiftCode",
    responsibleTeamLabel = "responsibleTeamLabel"
}


registerEnumType(CspDeescalationRequestScalarFieldEnum, { name: 'CspDeescalationRequestScalarFieldEnum', description: undefined })
