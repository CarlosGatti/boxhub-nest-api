import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleRevisionStatus {
    DRAFT = "DRAFT",
    PUBLISHED = "PUBLISHED",
    ARCHIVED = "ARCHIVED"
}


registerEnumType(CspScheduleRevisionStatus, { name: 'CspScheduleRevisionStatus', description: undefined })
