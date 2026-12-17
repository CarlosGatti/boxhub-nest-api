import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleRevisionScalarFieldEnum {
    id = "id",
    scheduleMonthId = "scheduleMonthId",
    version = "version",
    status = "status",
    lockVersion = "lockVersion",
    createdByUserId = "createdByUserId",
    publishedAt = "publishedAt",
    publishReason = "publishReason",
    parentRevisionId = "parentRevisionId",
    correctionNote = "correctionNote",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspScheduleRevisionScalarFieldEnum, { name: 'CspScheduleRevisionScalarFieldEnum', description: undefined })
