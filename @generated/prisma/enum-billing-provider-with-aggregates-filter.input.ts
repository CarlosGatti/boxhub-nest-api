import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingProvider } from './billing-provider.enum';
import { NestedEnumBillingProviderWithAggregatesFilter } from './nested-enum-billing-provider-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumBillingProviderFilter } from './nested-enum-billing-provider-filter.input';

@InputType()
export class EnumBillingProviderWithAggregatesFilter {

    @Field(() => BillingProvider, {nullable:true})
    equals?: keyof typeof BillingProvider;

    @Field(() => [BillingProvider], {nullable:true})
    in?: Array<keyof typeof BillingProvider>;

    @Field(() => [BillingProvider], {nullable:true})
    notIn?: Array<keyof typeof BillingProvider>;

    @Field(() => NestedEnumBillingProviderWithAggregatesFilter, {nullable:true})
    not?: NestedEnumBillingProviderWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumBillingProviderFilter, {nullable:true})
    _min?: NestedEnumBillingProviderFilter;

    @Field(() => NestedEnumBillingProviderFilter, {nullable:true})
    _max?: NestedEnumBillingProviderFilter;
}
