import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationGalleryPostStatus {
    DRAFT = "DRAFT",
    PUBLISHED = "PUBLISHED"
}


registerEnumType(DefinedOrganizationGalleryPostStatus, { name: 'DefinedOrganizationGalleryPostStatus', description: undefined })
