import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerCreateInput } from './billing-customer-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneBillingCustomerArgs {

    @Field(() => BillingCustomerCreateInput, {nullable:false})
    @Type(() => BillingCustomerCreateInput)
    data!: BillingCustomerCreateInput;
}
