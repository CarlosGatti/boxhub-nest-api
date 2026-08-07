import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationInstagramFeedScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    homepageEnabled = "homepageEnabled",
    homepageLimit = "homepageLimit",
    username = "username",
    profileUrl = "profileUrl",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationInstagramFeedScalarFieldEnum, { name: 'DefinedOrganizationInstagramFeedScalarFieldEnum', description: undefined })
