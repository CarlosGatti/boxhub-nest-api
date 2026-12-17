import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleReplacementScalarFieldEnum {
    id = "id",
    revisionId = "revisionId",
    absenceId = "absenceId",
    originalAssignmentId = "originalAssignmentId",
    coverEmployeeId = "coverEmployeeId",
    coverAssignmentId = "coverAssignmentId",
    note = "note"
}


registerEnumType(CspScheduleReplacementScalarFieldEnum, { name: 'CspScheduleReplacementScalarFieldEnum', description: undefined })
