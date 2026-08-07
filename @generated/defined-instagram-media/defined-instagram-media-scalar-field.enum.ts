import { registerEnumType } from '@nestjs/graphql';

export enum DefinedInstagramMediaScalarFieldEnum {
    id = "id",
    instagramIntegrationId = "instagramIntegrationId",
    instagramMediaId = "instagramMediaId",
    mediaType = "mediaType",
    mediaUrl = "mediaUrl",
    thumbnailUrl = "thumbnailUrl",
    permalink = "permalink",
    caption = "caption",
    instagramCreatedAt = "instagramCreatedAt",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedInstagramMediaScalarFieldEnum, { name: 'DefinedInstagramMediaScalarFieldEnum', description: undefined })
