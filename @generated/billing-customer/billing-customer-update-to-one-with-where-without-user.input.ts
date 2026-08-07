import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { Type } from 'class-transformer';
import { BillingCustomerUpdateWithoutUserInput } from './billing-customer-update-without-user.input';

@InputType()
export class BillingCustomerUpdateToOneWithWhereWithoutUserInput {

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;

    @Field(() => BillingCustomerUpdateWithoutUserInput, {nullable:false})
    @Type(() => BillingCustomerUpdateWithoutUserInput)
    data!: BillingCustomerUpdateWithoutUserInput;
}
