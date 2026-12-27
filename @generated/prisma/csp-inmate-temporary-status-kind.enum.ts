import { registerEnumType } from '@nestjs/graphql';

export enum CspInmateTemporaryStatusKind {
    ON_GROUND = "ON_GROUND",
    OFF_GROUND = "OFF_GROUND",
    OTHER = "OTHER"
}


registerEnumType(CspInmateTemporaryStatusKind, { name: 'CspInmateTemporaryStatusKind', description: undefined })
