import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationRole {
    OWNER = "OWNER",
    ADMIN = "ADMIN",
    MEMBER = "MEMBER"
}


registerEnumType(DefinedOrganizationRole, { name: 'DefinedOrganizationRole', description: undefined })
