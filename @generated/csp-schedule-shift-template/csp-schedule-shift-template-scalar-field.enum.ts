import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleShiftTemplateScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    code = "code",
    label = "label",
    startTimeLocal = "startTimeLocal",
    endTimeLocal = "endTimeLocal",
    crossesMidnight = "crossesMidnight",
    sortOrder = "sortOrder"
}


registerEnumType(CspScheduleShiftTemplateScalarFieldEnum, { name: 'CspScheduleShiftTemplateScalarFieldEnum', description: undefined })
