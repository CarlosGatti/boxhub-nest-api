import { registerEnumType } from '@nestjs/graphql';

export enum CspHousingCellScalarFieldEnum {
    id = "id",
    tierId = "tierId",
    code = "code",
    label = "label",
    capacity = "capacity",
    active = "active"
}


registerEnumType(CspHousingCellScalarFieldEnum, { name: 'CspHousingCellScalarFieldEnum', description: undefined })
