import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationGalleryMediaScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    galleryPostId = "galleryPostId",
    position = "position",
    kind = "kind",
    alt = "alt",
    width = "width",
    height = "height",
    bytes = "bytes",
    mime = "mime",
    storageKey = "storageKey",
    url = "url",
    thumbUrl = "thumbUrl",
    createdAt = "createdAt"
}


registerEnumType(DefinedOrganizationGalleryMediaScalarFieldEnum, { name: 'DefinedOrganizationGalleryMediaScalarFieldEnum', description: undefined })
