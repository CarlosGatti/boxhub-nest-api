import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleIdempotencyScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    key = "key",
    revisionId = "revisionId",
    operation = "operation",
    result = "result",
    createdAt = "createdAt"
}


registerEnumType(CspScheduleIdempotencyScalarFieldEnum, { name: 'CspScheduleIdempotencyScalarFieldEnum', description: undefined })
