import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';
import { Type } from 'class-transformer';
import { BillingCustomerCreateInput } from './billing-customer-create.input';
import { BillingCustomerUpdateInput } from './billing-customer-update.input';

@ArgsType()
export class UpsertOneBillingCustomerArgs {

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:false})
    @Type(() => BillingCustomerWhereUniqueInput)
    where!: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;

    @Field(() => BillingCustomerCreateInput, {nullable:false})
    @Type(() => BillingCustomerCreateInput)
    create!: BillingCustomerCreateInput;

    @Field(() => BillingCustomerUpdateInput, {nullable:false})
    @Type(() => BillingCustomerUpdateInput)
    update!: BillingCustomerUpdateInput;
}
