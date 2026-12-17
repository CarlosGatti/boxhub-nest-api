import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleAbsenceScalarFieldEnum {
    id = "id",
    revisionId = "revisionId",
    assignmentId = "assignmentId",
    absenceType = "absenceType",
    note = "note"
}


registerEnumType(CspScheduleAbsenceScalarFieldEnum, { name: 'CspScheduleAbsenceScalarFieldEnum', description: undefined })
