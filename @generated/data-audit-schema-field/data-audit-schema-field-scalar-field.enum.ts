import { registerEnumType } from '@nestjs/graphql';

export enum DataAuditSchemaFieldScalarFieldEnum {
    id = "id",
    auditRunId = "auditRunId",
    fieldPath = "fieldPath",
    detectedTypes = "detectedTypes",
    occurrenceCount = "occurrenceCount",
    profileCoverage = "profileCoverage",
    classification = "classification",
    expectedPublic = "expectedPublic",
    academyUseful = "academyUseful",
    sampleValueMasked = "sampleValueMasked",
    notes = "notes",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DataAuditSchemaFieldScalarFieldEnum, { name: 'DataAuditSchemaFieldScalarFieldEnum', description: undefined })
