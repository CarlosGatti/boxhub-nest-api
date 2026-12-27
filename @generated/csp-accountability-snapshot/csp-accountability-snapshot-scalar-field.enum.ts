import { registerEnumType } from '@nestjs/graphql';

export enum CspAccountabilitySnapshotScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    capturedAt = "capturedAt",
    onGround = "onGround",
    offGround = "offGround",
    headcount = "headcount",
    unverifiedCount = "unverifiedCount",
    reconciliationRequired = "reconciliationRequired",
    source = "source",
    metadata = "metadata"
}


registerEnumType(CspAccountabilitySnapshotScalarFieldEnum, { name: 'CspAccountabilitySnapshotScalarFieldEnum', description: undefined })
