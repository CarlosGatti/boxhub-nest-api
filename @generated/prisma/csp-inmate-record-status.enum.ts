import { registerEnumType } from '@nestjs/graphql';

export enum CspInmateRecordStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    ARCHIVED = "ARCHIVED"
}


registerEnumType(CspInmateRecordStatus, { name: 'CspInmateRecordStatus', description: undefined })
