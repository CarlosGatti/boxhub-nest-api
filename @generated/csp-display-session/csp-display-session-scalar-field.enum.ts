import { registerEnumType } from '@nestjs/graphql';

export enum CspDisplaySessionScalarFieldEnum {
    id = "id",
    profileId = "profileId",
    tokenHash = "tokenHash",
    expiresAt = "expiresAt",
    revokedAt = "revokedAt",
    lastSyncAt = "lastSyncAt",
    createdAt = "createdAt"
}


registerEnumType(CspDisplaySessionScalarFieldEnum, { name: 'CspDisplaySessionScalarFieldEnum', description: undefined })
