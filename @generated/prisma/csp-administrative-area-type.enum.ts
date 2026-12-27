import { registerEnumType } from '@nestjs/graphql';

export enum CspAdministrativeAreaType {
    INTAKE = "INTAKE",
    MEDICAL_HOLD = "MEDICAL_HOLD",
    OTHER = "OTHER"
}


registerEnumType(CspAdministrativeAreaType, { name: 'CspAdministrativeAreaType', description: undefined })
