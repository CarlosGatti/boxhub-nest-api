import { registerEnumType } from '@nestjs/graphql';

export enum CspInmateTemporaryStatusScalarFieldEnum {
    id = "id",
    inmateId = "inmateId",
    statusKind = "statusKind",
    effectiveAt = "effectiveAt",
    endedAt = "endedAt",
    note = "note"
}


registerEnumType(CspInmateTemporaryStatusScalarFieldEnum, { name: 'CspInmateTemporaryStatusScalarFieldEnum', description: undefined })
