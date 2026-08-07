import { registerEnumType } from '@nestjs/graphql';

export enum BillingSubscriptionScalarFieldEnum {
    id = "id",
    userId = "userId",
    appId = "appId",
    planId = "planId",
    provider = "provider",
    externalCustomerId = "externalCustomerId",
    externalSubscriptionId = "externalSubscriptionId",
    status = "status",
    currentPeriodStart = "currentPeriodStart",
    currentPeriodEnd = "currentPeriodEnd",
    cancelAtPeriodEnd = "cancelAtPeriodEnd",
    canceledAt = "canceledAt",
    metadata = "metadata",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(BillingSubscriptionScalarFieldEnum, { name: 'BillingSubscriptionScalarFieldEnum', description: undefined })
