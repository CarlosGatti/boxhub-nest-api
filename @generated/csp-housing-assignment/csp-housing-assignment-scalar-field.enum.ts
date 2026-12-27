import { registerEnumType } from '@nestjs/graphql';

export enum CspHousingAssignmentScalarFieldEnum {
    id = "id",
    inmateId = "inmateId",
    cellId = "cellId",
    startedAt = "startedAt",
    endedAt = "endedAt",
    verifiedAt = "verifiedAt",
    verifiedByUserId = "verifiedByUserId",
    note = "note"
}


registerEnumType(CspHousingAssignmentScalarFieldEnum, { name: 'CspHousingAssignmentScalarFieldEnum', description: undefined })
