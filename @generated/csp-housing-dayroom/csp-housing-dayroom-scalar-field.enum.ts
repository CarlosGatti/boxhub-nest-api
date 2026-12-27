import { registerEnumType } from '@nestjs/graphql';

export enum CspHousingDayroomScalarFieldEnum {
    id = "id",
    podId = "podId",
    code = "code",
    label = "label",
    sortOrder = "sortOrder",
    active = "active"
}


registerEnumType(CspHousingDayroomScalarFieldEnum, { name: 'CspHousingDayroomScalarFieldEnum', description: undefined })
