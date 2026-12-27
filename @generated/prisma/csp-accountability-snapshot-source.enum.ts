import { registerEnumType } from '@nestjs/graphql';

export enum CspAccountabilitySnapshotSource {
    MANUAL = "MANUAL",
    CALCULATED = "CALCULATED",
    IMPORT = "IMPORT"
}


registerEnumType(CspAccountabilitySnapshotSource, { name: 'CspAccountabilitySnapshotSource', description: undefined })
