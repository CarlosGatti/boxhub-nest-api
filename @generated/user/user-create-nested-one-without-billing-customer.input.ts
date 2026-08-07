import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutBillingCustomerInput } from './user-create-without-billing-customer.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutBillingCustomerInput } from './user-create-or-connect-without-billing-customer.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutBillingCustomerInput {

    @Field(() => UserCreateWithoutBillingCustomerInput, {nullable:true})
    @Type(() => UserCreateWithoutBillingCustomerInput)
    create?: UserCreateWithoutBillingCustomerInput;

    @Field(() => UserCreateOrConnectWithoutBillingCustomerInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutBillingCustomerInput)
    connectOrCreate?: UserCreateOrConnectWithoutBillingCustomerInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
