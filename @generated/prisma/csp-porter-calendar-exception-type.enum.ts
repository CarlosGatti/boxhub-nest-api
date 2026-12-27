import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterCalendarExceptionType {
    HOLIDAY = "HOLIDAY",
    NON_WORKDAY = "NON_WORKDAY",
    EXTRA_WORKDAY = "EXTRA_WORKDAY",
    CANCELLED_WORKDAY = "CANCELLED_WORKDAY"
}


registerEnumType(CspPorterCalendarExceptionType, { name: 'CspPorterCalendarExceptionType', description: undefined })
