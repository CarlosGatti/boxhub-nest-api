import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionStatus } from './billing-subscription-status.enum';
import { NestedEnumBillingSubscriptionStatusFilter } from './nested-enum-billing-subscription-status-filter.input';

@InputType()
export class EnumBillingSubscriptionStatusFilter {

    @Field(() => BillingSubscriptionStatus, {nullable:true})
    equals?: keyof typeof BillingSubscriptionStatus;

    @Field(() => [BillingSubscriptionStatus], {nullable:true})
    in?: Array<keyof typeof BillingSubscriptionStatus>;

    @Field(() => [BillingSubscriptionStatus], {nullable:true})
    notIn?: Array<keyof typeof BillingSubscriptionStatus>;

    @Field(() => NestedEnumBillingSubscriptionStatusFilter, {nullable:true})
    not?: NestedEnumBillingSubscriptionStatusFilter;
}
