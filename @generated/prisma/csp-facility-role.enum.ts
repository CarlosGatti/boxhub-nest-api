import { registerEnumType } from '@nestjs/graphql';

export enum CspFacilityRole {
    FACILITY_ADMIN = "FACILITY_ADMIN",
    HOUSING_ADMIN = "HOUSING_ADMIN",
    HOUSING_VIEWER = "HOUSING_VIEWER",
    DEESCALATION_COORDINATOR = "DEESCALATION_COORDINATOR",
    DEESCALATION_VIEWER = "DEESCALATION_VIEWER",
    DISPLAY_OPERATOR = "DISPLAY_OPERATOR",
    PORTER_COORDINATOR = "PORTER_COORDINATOR",
    PORTER_VIEWER = "PORTER_VIEWER"
}


registerEnumType(CspFacilityRole, { name: 'CspFacilityRole', description: undefined })
