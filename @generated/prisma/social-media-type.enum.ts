import { registerEnumType } from '@nestjs/graphql';

export enum SocialMediaType {
    IMAGE = "IMAGE",
    VIDEO = "VIDEO",
    CAROUSEL = "CAROUSEL"
}


registerEnumType(SocialMediaType, { name: 'SocialMediaType', description: undefined })
