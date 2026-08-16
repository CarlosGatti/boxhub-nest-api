import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationGalleryPostScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    title = "title",
    caption = "caption",
    eventDate = "eventDate",
    venue = "venue",
    city = "city",
    stateCode = "stateCode",
    stateName = "stateName",
    locationLabel = "locationLabel",
    status = "status",
    publishedAt = "publishedAt",
    coverMediaId = "coverMediaId",
    sortOrder = "sortOrder",
    createdByUserId = "createdByUserId",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationGalleryPostScalarFieldEnum, { name: 'DefinedOrganizationGalleryPostScalarFieldEnum', description: undefined })
