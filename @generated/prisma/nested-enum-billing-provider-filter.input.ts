import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingProvider } from './billing-provider.enum';

@InputType()
export class NestedEnumBillingProviderFilter {

    @Field(() => BillingProvider, {nullable:true})
    equals?: keyof typeof BillingProvider;

    @Field(() => [BillingProvider], {nullable:true})
    in?: Array<keyof typeof BillingProvider>;

    @Field(() => [BillingProvider], {nullable:true})
    notIn?: Array<keyof typeof BillingProvider>;

    @Field(() => NestedEnumBillingProviderFilter, {nullable:true})
    not?: NestedEnumBillingProviderFilter;
}
