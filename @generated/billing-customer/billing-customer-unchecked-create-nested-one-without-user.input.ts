import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingCustomerCreateWithoutUserInput } from './billing-customer-create-without-user.input';
import { Type } from 'class-transformer';
import { BillingCustomerCreateOrConnectWithoutUserInput } from './billing-customer-create-or-connect-without-user.input';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';

@InputType()
export class BillingCustomerUncheckedCreateNestedOneWithoutUserInput {

    @Field(() => BillingCustomerCreateWithoutUserInput, {nullable:true})
    @Type(() => BillingCustomerCreateWithoutUserInput)
    create?: BillingCustomerCreateWithoutUserInput;

    @Field(() => BillingCustomerCreateOrConnectWithoutUserInput, {nullable:true})
    @Type(() => BillingCustomerCreateOrConnectWithoutUserInput)
    connectOrCreate?: BillingCustomerCreateOrConnectWithoutUserInput;

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:true})
    @Type(() => BillingCustomerWhereUniqueInput)
    connect?: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;
}
