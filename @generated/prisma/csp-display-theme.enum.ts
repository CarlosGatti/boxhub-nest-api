import { registerEnumType } from '@nestjs/graphql';

export enum CspDisplayTheme {
    DARK = "DARK"
}


registerEnumType(CspDisplayTheme, { name: 'CspDisplayTheme', description: undefined })
