import { registerEnumType } from '@nestjs/graphql';

export enum CspFacilityMemberScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    userId = "userId",
    role = "role",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CspFacilityMemberScalarFieldEnum, { name: 'CspFacilityMemberScalarFieldEnum', description: undefined })
