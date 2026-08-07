import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingCustomerCreateWithoutUserInput } from './billing-customer-create-without-user.input';
import { Type } from 'class-transformer';
import { BillingCustomerCreateOrConnectWithoutUserInput } from './billing-customer-create-or-connect-without-user.input';
import { BillingCustomerUpsertWithoutUserInput } from './billing-customer-upsert-without-user.input';
import { BillingCustomerWhereInput } from './billing-customer-where.input';
import { Prisma } from '@prisma/client';
import { BillingCustomerWhereUniqueInput } from './billing-customer-where-unique.input';
import { BillingCustomerUpdateToOneWithWhereWithoutUserInput } from './billing-customer-update-to-one-with-where-without-user.input';

@InputType()
export class BillingCustomerUncheckedUpdateOneWithoutUserNestedInput {

    @Field(() => BillingCustomerCreateWithoutUserInput, {nullable:true})
    @Type(() => BillingCustomerCreateWithoutUserInput)
    create?: BillingCustomerCreateWithoutUserInput;

    @Field(() => BillingCustomerCreateOrConnectWithoutUserInput, {nullable:true})
    @Type(() => BillingCustomerCreateOrConnectWithoutUserInput)
    connectOrCreate?: BillingCustomerCreateOrConnectWithoutUserInput;

    @Field(() => BillingCustomerUpsertWithoutUserInput, {nullable:true})
    @Type(() => BillingCustomerUpsertWithoutUserInput)
    upsert?: BillingCustomerUpsertWithoutUserInput;

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    disconnect?: BillingCustomerWhereInput;

    @Field(() => BillingCustomerWhereInput, {nullable:true})
    @Type(() => BillingCustomerWhereInput)
    delete?: BillingCustomerWhereInput;

    @Field(() => BillingCustomerWhereUniqueInput, {nullable:true})
    @Type(() => BillingCustomerWhereUniqueInput)
    connect?: Prisma.AtLeast<BillingCustomerWhereUniqueInput, 'id' | 'userId' | 'stripeCustomerId'>;

    @Field(() => BillingCustomerUpdateToOneWithWhereWithoutUserInput, {nullable:true})
    @Type(() => BillingCustomerUpdateToOneWithWhereWithoutUserInput)
    update?: BillingCustomerUpdateToOneWithWhereWithoutUserInput;
}
