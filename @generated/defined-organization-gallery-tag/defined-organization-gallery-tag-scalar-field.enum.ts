import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationGalleryTagScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    slug = "slug",
    label = "label"
}


registerEnumType(DefinedOrganizationGalleryTagScalarFieldEnum, { name: 'DefinedOrganizationGalleryTagScalarFieldEnum', description: undefined })
