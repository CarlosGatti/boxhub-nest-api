import { registerEnumType } from '@nestjs/graphql';

export enum BillingPlanScalarFieldEnum {
    id = "id",
    appId = "appId",
    code = "code",
    name = "name",
    description = "description",
    stripePriceId = "stripePriceId",
    stripeProductId = "stripeProductId",
    interval = "interval",
    amountCents = "amountCents",
    currency = "currency",
    active = "active",
    sortOrder = "sortOrder",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(BillingPlanScalarFieldEnum, { name: 'BillingPlanScalarFieldEnum', description: undefined })
