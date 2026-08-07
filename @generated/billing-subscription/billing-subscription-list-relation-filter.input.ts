import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';

@InputType()
export class BillingSubscriptionListRelationFilter {

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    every?: BillingSubscriptionWhereInput;

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    some?: BillingSubscriptionWhereInput;

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    none?: BillingSubscriptionWhereInput;
}
