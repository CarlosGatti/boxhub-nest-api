import { registerEnumType } from '@nestjs/graphql';

export enum CspAdministrativeAreaScalarFieldEnum {
    id = "id",
    facilityId = "facilityId",
    code = "code",
    label = "label",
    areaType = "areaType",
    sortOrder = "sortOrder",
    active = "active"
}


registerEnumType(CspAdministrativeAreaScalarFieldEnum, { name: 'CspAdministrativeAreaScalarFieldEnum', description: undefined })
