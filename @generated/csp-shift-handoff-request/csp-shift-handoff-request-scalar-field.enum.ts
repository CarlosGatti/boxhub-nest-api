import { registerEnumType } from '@nestjs/graphql';

export enum CspShiftHandoffRequestScalarFieldEnum {
    id = "id",
    handoffId = "handoffId",
    requestId = "requestId"
}


registerEnumType(CspShiftHandoffRequestScalarFieldEnum, { name: 'CspShiftHandoffRequestScalarFieldEnum', description: undefined })
