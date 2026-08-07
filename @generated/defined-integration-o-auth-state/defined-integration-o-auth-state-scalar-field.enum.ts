import { registerEnumType } from '@nestjs/graphql';

export enum DefinedIntegrationOAuthStateScalarFieldEnum {
    id = "id",
    token = "token",
    provider = "provider",
    organizationId = "organizationId",
    userId = "userId",
    expiresAt = "expiresAt",
    consumedAt = "consumedAt",
    createdAt = "createdAt"
}


registerEnumType(DefinedIntegrationOAuthStateScalarFieldEnum, { name: 'DefinedIntegrationOAuthStateScalarFieldEnum', description: undefined })
