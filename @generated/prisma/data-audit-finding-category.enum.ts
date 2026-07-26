import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditFindingCategory {
    DATA_CONFLICT = "DATA_CONFLICT",
    MISSING_DATA = "MISSING_DATA",
    DUPLICATE = "DUPLICATE",
    INVALID_FORMAT = "INVALID_FORMAT",
    VISIBILITY_MISMATCH = "VISIBILITY_MISMATCH",
    SCHEMA_DRIFT = "SCHEMA_DRIFT",
    PUBLIC_DATA_EXPOSURE = "PUBLIC_DATA_EXPOSURE",
    POTENTIAL_SECURITY_EXPOSURE = "POTENTIAL_SECURITY_EXPOSURE"
}


registerEnumType(DataAuditFindingCategory, { name: 'DataAuditFindingCategory', description: undefined })
