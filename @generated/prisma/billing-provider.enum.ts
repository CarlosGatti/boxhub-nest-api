import { registerEnumType } from '@nestjs/graphql';

export enum BillingProvider {
    STRIPE = "STRIPE",
    APPLE = "APPLE",
    LEMON = "LEMON"
}


registerEnumType(BillingProvider, { name: 'BillingProvider', description: undefined })
