import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationBlogPostScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    slug = "slug",
    title = "title",
    excerpt = "excerpt",
    body = "body",
    coverImageUrl = "coverImageUrl",
    authorName = "authorName",
    status = "status",
    publishedAt = "publishedAt",
    tags = "tags",
    seoTitle = "seoTitle",
    seoDescription = "seoDescription",
    readingTimeMinutes = "readingTimeMinutes",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    createdByUserId = "createdByUserId"
}


registerEnumType(DefinedOrganizationBlogPostScalarFieldEnum, { name: 'DefinedOrganizationBlogPostScalarFieldEnum', description: undefined })
