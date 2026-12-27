import { registerEnumType } from '@nestjs/graphql';

export enum CspDisplayPrivacyMode {
    AGGREGATE_ONLY = "AGGREGATE_ONLY",
    DE_IDENTIFIED_DEMO = "DE_IDENTIFIED_DEMO"
}


registerEnumType(CspDisplayPrivacyMode, { name: 'CspDisplayPrivacyMode', description: undefined })
