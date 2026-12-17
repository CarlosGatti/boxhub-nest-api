import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleAssignmentScalarFieldEnum {
    id = "id",
    revisionId = "revisionId",
    employeeId = "employeeId",
    operationalDate = "operationalDate",
    startsAt = "startsAt",
    endsAt = "endsAt",
    postId = "postId",
    shiftTemplateId = "shiftTemplateId",
    assignmentType = "assignmentType",
    scheduleCode = "scheduleCode"
}


registerEnumType(CspScheduleAssignmentScalarFieldEnum, { name: 'CspScheduleAssignmentScalarFieldEnum', description: undefined })
