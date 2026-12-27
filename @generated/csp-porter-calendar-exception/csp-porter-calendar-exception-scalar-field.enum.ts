import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterCalendarExceptionScalarFieldEnum {
    id = "id",
    calendarId = "calendarId",
    date = "date",
    exceptionType = "exceptionType",
    reason = "reason",
    createdByUserId = "createdByUserId",
    createdAt = "createdAt"
}


registerEnumType(CspPorterCalendarExceptionScalarFieldEnum, { name: 'CspPorterCalendarExceptionScalarFieldEnum', description: undefined })
