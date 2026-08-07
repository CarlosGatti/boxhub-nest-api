import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerUpdateManyMutationInput } from './billing-customer-update-many-mutation.input';
import { Type } from 'class-transformer';
import { BillingCustomerWhereInput } from './billing-customer-where.input';

@ArgsType()
export class UpdateManyBillingCustomerArgs {

    @Field(() => BillingCustomerUpdateManyMutationInput, {nullable:false})
    @Type(() => BillingCustomerUpdateManyMutationInput)
    data!: BillingCustomerUpdateManyMutationInput;

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    where?: BillingCustomerWhereInput;
}
