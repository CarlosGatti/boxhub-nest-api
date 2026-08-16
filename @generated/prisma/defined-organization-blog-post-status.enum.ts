import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationBlogPostStatus {
    DRAFT = "DRAFT",
    PUBLISHED = "PUBLISHED",
    ARCHIVED = "ARCHIVED"
}


registerEnumType(DefinedOrganizationBlogPostStatus, { name: 'DefinedOrganizationBlogPostStatus', description: undefined })
