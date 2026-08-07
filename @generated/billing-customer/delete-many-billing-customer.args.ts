import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyBillingCustomerArgs {

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;
}
