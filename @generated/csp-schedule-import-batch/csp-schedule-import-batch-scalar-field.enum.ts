import { registerEnumType } from '@nestjs/graphql';

export enum CspScheduleImportBatchScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    fileSha256 = "fileSha256",
    status = "status",
    report = "report",
    createdAt = "createdAt",
    appliedAt = "appliedAt"
}


registerEnumType(CspScheduleImportBatchScalarFieldEnum, { name: 'CspScheduleImportBatchScalarFieldEnum', description: undefined })
