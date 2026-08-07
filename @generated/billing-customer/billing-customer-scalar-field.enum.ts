import { registerEnumType } from '@nestjs/graphql';

export enum BillingCustomerScalarFieldEnum {
    id = "id",
    userId = "userId",
    stripeCustomerId = "stripeCustomerId",
    email = "email",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(BillingCustomerScalarFieldEnum, { name: 'BillingCustomerScalarFieldEnum', description: undefined })
