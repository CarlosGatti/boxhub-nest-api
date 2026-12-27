import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterPositionScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    code = "code",
    label = "label",
    description = "description",
    administrativeAreaId = "administrativeAreaId",
    maxActiveAssignments = "maxActiveAssignments",
    active = "active",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspPorterPositionScalarFieldEnum, { name: 'CspPorterPositionScalarFieldEnum', description: undefined })
