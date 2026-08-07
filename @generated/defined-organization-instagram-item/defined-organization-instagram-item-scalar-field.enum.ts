import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationInstagramItemScalarFieldEnum {
    id = "id",
    feedId = "feedId",
    sortOrder = "sortOrder",
    mediaType = "mediaType",
    mediaUrl = "mediaUrl",
    thumbnailUrl = "thumbnailUrl",
    permalink = "permalink",
    caption = "caption",
    publishedAt = "publishedAt",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationInstagramItemScalarFieldEnum, { name: 'DefinedOrganizationInstagramItemScalarFieldEnum', description: undefined })
