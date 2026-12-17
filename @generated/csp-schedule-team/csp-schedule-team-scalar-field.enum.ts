import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleTeamScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    code = "code",
    label = "label",
    sortOrder = "sortOrder"
}


registerEnumType(CspScheduleTeamScalarFieldEnum, { name: 'CspScheduleTeamScalarFieldEnum', description: undefined })
