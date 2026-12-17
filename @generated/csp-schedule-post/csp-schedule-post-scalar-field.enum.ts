import { registerEnumType } from '@nestjs/graphql';

export enum CspSchedulePostScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    code = "code",
    label = "label"
}


registerEnumType(CspSchedulePostScalarFieldEnum, { name: 'CspSchedulePostScalarFieldEnum', description: undefined })
