import { registerEnumType } from '@nestjs/graphql';

export enum CspShiftHandoffScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    fromShiftCode = "fromShiftCode",
    toShiftCode = "toShiftCode",
    handoffAt = "handoffAt",
    acknowledgedByUserId = "acknowledgedByUserId",
    acknowledgedAt = "acknowledgedAt",
    note = "note"
}


registerEnumType(CspShiftHandoffScalarFieldEnum, { name: 'CspShiftHandoffScalarFieldEnum', description: undefined })
