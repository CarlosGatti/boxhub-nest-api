import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingCustomerUpdateWithoutUserInput } from './billing-customer-update-without-user.input';
import { Type } from 'class-transformer';
import { BillingCustomerCreateWithoutUserInput } from './billing-customer-create-without-user.input';
import { BillingCustomerWhereInput } from './billing-customer-where.input';

@InputType()
export class BillingCustomerUpsertWithoutUserInput {

    @Field(() => BillingCustomerUpdateWithoutUserInput, {nullable:false})
    @Type(() => BillingCustomerUpdateWithoutUserInput)
    update!: BillingCustomerUpdateWithoutUserInput;

    @Field(() => BillingCustomerCreateWithoutUserInput, {nullable:false})
    @Type(() => BillingCustomerCreateWithoutUserInput)
    create!: BillingCustomerCreateWithoutUserInput;

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;
}
