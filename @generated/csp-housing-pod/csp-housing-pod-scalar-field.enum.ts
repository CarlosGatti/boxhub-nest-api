import { registerEnumType } from '@nestjs/graphql';

export enum CspHousingPodScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    code = "code",
    label = "label",
    sortOrder = "sortOrder",
    active = "active"
}


registerEnumType(CspHousingPodScalarFieldEnum, { name: 'CspHousingPodScalarFieldEnum', description: undefined })
