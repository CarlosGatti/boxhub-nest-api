import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleMonthScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    year = "year",
    month = "month",
    publishedRevisionId = "publishedRevisionId"
}


registerEnumType(CspScheduleMonthScalarFieldEnum, { name: 'CspScheduleMonthScalarFieldEnum', description: undefined })
