import { registerEnumType } from '@nestjs/graphql';

export enum DefinedInstagramIntegrationScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    instagramUserId = "instagramUserId",
    username = "username",
    profileUrl = "profileUrl",
    accessTokenEncrypted = "accessTokenEncrypted",
    tokenExpiresAt = "tokenExpiresAt",
    enabled = "enabled",
    homepageEnabled = "homepageEnabled",
    homepageLimit = "homepageLimit",
    lastSyncAt = "lastSyncAt",
    connectedAt = "connectedAt",
    updatedAt = "updatedAt",
    connectedByUserId = "connectedByUserId"
}


registerEnumType(DefinedInstagramIntegrationScalarFieldEnum, { name: 'DefinedInstagramIntegrationScalarFieldEnum', description: undefined })
