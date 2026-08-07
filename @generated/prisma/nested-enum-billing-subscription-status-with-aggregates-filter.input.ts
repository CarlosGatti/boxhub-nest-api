import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionStatus } from './billing-subscription-status.enum';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumBillingSubscriptionStatusFilter } from './nested-enum-billing-subscription-status-filter.input';

@InputType()
export class NestedEnumBillingSubscriptionStatusWithAggregatesFilter {

    @Field(() => BillingSubscriptionStatus, {nullable:true})
    equals?: keyof typeof BillingSubscriptionStatus;

    @Field(() => [BillingSubscriptionStatus], {nullable:true})
    in?: Array<keyof typeof BillingSubscriptionStatus>;

    @Field(() => [BillingSubscriptionStatus], {nullable:true})
    notIn?: Array<keyof typeof BillingSubscriptionStatus>;

    @Field(() => NestedEnumBillingSubscriptionStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumBillingSubscriptionStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumBillingSubscriptionStatusFilter, {nullable:true})
    _min?: NestedEnumBillingSubscriptionStatusFilter;

    @Field(() => NestedEnumBillingSubscriptionStatusFilter, {nullable:true})
    _max?: NestedEnumBillingSubscriptionStatusFilter;
}
