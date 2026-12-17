import { registerEnumType } from '@nestjs/graphql';

export enum CspAbsenceType {
    CALL_OFF = "CALL_OFF",
    LEAVE = "LEAVE",
    OTHER = "OTHER"
}


registerEnumType(CspAbsenceType, { name: 'CspAbsenceType', description: undefined })
