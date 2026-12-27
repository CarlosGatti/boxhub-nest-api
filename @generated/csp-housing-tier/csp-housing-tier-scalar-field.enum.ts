import { registerEnumType } from '@nestjs/graphql';

export enum CspHousingTierScalarFieldEnum {
    id = "id",
    dayroomId = "dayroomId",
    code = "code",
    label = "label",
    tierKind = "tierKind",
    sortOrder = "sortOrder",
    active = "active"
}


registerEnumType(CspHousingTierScalarFieldEnum, { name: 'CspHousingTierScalarFieldEnum', description: undefined })
