import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationScalarFieldEnum {
    id = "id",
    name = "name",
    slug = "slug",
    legalName = "legalName",
    website = "website",
    timezone = "timezone",
    active = "active",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationScalarFieldEnum, { name: 'DefinedOrganizationScalarFieldEnum', description: undefined })
