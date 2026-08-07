import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionStatus } from './billing-subscription-status.enum';

@InputType()
export class EnumBillingSubscriptionStatusFieldUpdateOperationsInput {

    @Field(() => BillingSubscriptionStatus, {nullable:true})
    set?: keyof typeof BillingSubscriptionStatus;
}
