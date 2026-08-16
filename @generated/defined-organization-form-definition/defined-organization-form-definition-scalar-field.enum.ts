import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationFormDefinitionScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    key = "key",
    label = "label",
    schema = "schema",
    notificationEmail = "notificationEmail",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationFormDefinitionScalarFieldEnum, { name: 'DefinedOrganizationFormDefinitionScalarFieldEnum', description: undefined })
