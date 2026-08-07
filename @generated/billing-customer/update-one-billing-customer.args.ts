import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerUpdateInput } from './billing-customer-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';

@ArgsType()
export class UpdateOneBillingCustomerArgs {

    @Field(() => BillingCustomerUpdateInput, {nullable:false})
    @Type(() => BillingCustomerUpdateInput)
    data!: BillingCustomerUpdateInput;

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:false})
    @Type(() => BillingCustomerWhereUniqueInput)
    where!: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;
}
