import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';
import { Type } from 'class-transformer';
import { BillingCustomerCreateWithoutUserInput } from './billing-customer-create-without-user.input';

@InputType()
export class BillingCustomerCreateOrConnectWithoutUserInput {

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:false})
    @Type(() => BillingCustomerWhereUniqueInput)
    where!: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;

    @Field(() => BillingCustomerCreateWithoutUserInput, {nullable:false})
    @Type(() => BillingCustomerCreateWithoutUserInput)
    create!: BillingCustomerCreateWithoutUserInput;
}
