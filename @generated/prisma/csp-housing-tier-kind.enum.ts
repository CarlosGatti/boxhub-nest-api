import { registerEnumType } from '@nestjs/graphql';

export enum CspHousingTierKind {
    LOWER = "LOWER",
    UPPER = "UPPER",
    OTHER = "OTHER"
}


registerEnumType(CspHousingTierKind, { name: 'CspHousingTierKind', description: undefined })
