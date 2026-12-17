import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleCodeScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    code = "code",
    label = "label",
    countsAsWork = "countsAsWork",
    needsReview = "needsReview"
}


registerEnumType(CspScheduleCodeScalarFieldEnum, { name: 'CspScheduleCodeScalarFieldEnum', description: undefined })
