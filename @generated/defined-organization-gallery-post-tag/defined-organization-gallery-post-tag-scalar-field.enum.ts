import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationGalleryPostTagScalarFieldEnum {
    galleryPostId = "galleryPostId",
    galleryTagId = "galleryTagId"
}


registerEnumType(DefinedOrganizationGalleryPostTagScalarFieldEnum, { name: 'DefinedOrganizationGalleryPostTagScalarFieldEnum', description: undefined })
