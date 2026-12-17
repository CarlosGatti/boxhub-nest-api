import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleRotationScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    teamId = "teamId",
    label = "label",
    anchorDate = "anchorDate",
    pattern = "pattern",
    effectiveFrom = "effectiveFrom",
    effectiveTo = "effectiveTo",
    version = "version"
}


registerEnumType(CspScheduleRotationScalarFieldEnum, { name: 'CspScheduleRotationScalarFieldEnum', description: undefined })
