import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditFindingScalarFieldEnum {
    id = "id",
    auditRunId = "auditRunId",
    profileId = "profileId",
    category = "category",
    severity = "severity",
    status = "status",
    ruleCode = "ruleCode",
    title = "title",
    description = "description",
    fieldPath = "fieldPath",
    expectedValue = "expectedValue",
    actualValue = "actualValue",
    evidence = "evidence",
    recommendation = "recommendation",
    reviewedByUserId = "reviewedByUserId",
    reviewedAt = "reviewedAt",
    reviewNote = "reviewNote",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DataAuditFindingScalarFieldEnum, { name: 'DataAuditFindingScalarFieldEnum', description: undefined })
