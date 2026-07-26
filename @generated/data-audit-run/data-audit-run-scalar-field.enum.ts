import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditRunScalarFieldEnum {
    id = "id",
    status = "status",
    source = "source",
    sourceBaseUrl = "sourceBaseUrl",
    startedAt = "startedAt",
    completedAt = "completedAt",
    failedAt = "failedAt",
    requestedByUserId = "requestedByUserId",
    requestCount = "requestCount",
    profileCount = "profileCount",
    agentCount = "agentCount",
    lenderCount = "lenderCount",
    newProfileCount = "newProfileCount",
    changedProfileCount = "changedProfileCount",
    removedProfileCount = "removedProfileCount",
    discrepancyCount = "discrepancyCount",
    exposureFindingCount = "exposureFindingCount",
    schemaFieldCount = "schemaFieldCount",
    errorMessage = "errorMessage",
    overviewMetrics = "overviewMetrics",
    contentInsights = "contentInsights",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DataAuditRunScalarFieldEnum, { name: 'DataAuditRunScalarFieldEnum', description: undefined })
