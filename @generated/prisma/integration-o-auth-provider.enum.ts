import { registerEnumType } from '@nestjs/graphql';

export enum IntegrationOAuthProvider {
    INSTAGRAM = "INSTAGRAM"
}


registerEnumType(IntegrationOAuthProvider, { name: 'IntegrationOAuthProvider', description: undefined })
