import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';

@InputType()
export class BillingCustomerNullableRelationFilter {

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    is?: BillingCustomerWhereInput;

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    isNot?: BillingCustomerWhereInput;
}
