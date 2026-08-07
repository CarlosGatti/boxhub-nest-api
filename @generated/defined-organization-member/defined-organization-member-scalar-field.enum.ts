import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationMemberScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    userId = "userId",
    role = "role",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationMemberScalarFieldEnum, { name: 'DefinedOrganizationMemberScalarFieldEnum', description: undefined })
