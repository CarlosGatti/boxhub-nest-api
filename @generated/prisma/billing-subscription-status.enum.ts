import { registerEnumType } from '@nestjs/graphql';

export enum BillingSubscriptionStatus {
    ACTIVE = "ACTIVE",
    TRIALING = "TRIALING",
    PAST_DUE = "PAST_DUE",
    CANCELED = "CANCELED",
    INCOMPLETE = "INCOMPLETE",
    UNPAID = "UNPAID",
    PAUSED = "PAUSED"
}


registerEnumType(BillingSubscriptionStatus, { name: 'BillingSubscriptionStatus', description: undefined })
