import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutBillingCustomerInput } from './user-create-without-billing-customer.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutBillingCustomerInput } from './user-create-or-connect-without-billing-customer.input';
import { UserUpsertWithoutBillingCustomerInput } from './user-upsert-without-billing-customer.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutBillingCustomerInput } from './user-update-to-one-with-where-without-billing-customer.input';

@InputType()
export class UserUpdateOneRequiredWithoutBillingCustomerNestedInput {

    @Field(() => UserCreateWithoutBillingCustomerInput, {nullable:true})
    @Type(() => UserCreateWithoutBillingCustomerInput)
    create?: UserCreateWithoutBillingCustomerInput;

    @Field(() => UserCreateOrConnectWithoutBillingCustomerInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutBillingCustomerInput)
    connectOrCreate?: UserCreateOrConnectWithoutBillingCustomerInput;

    @Field(() => UserUpsertWithoutBillingCustomerInput, {nullable:true})
    @Type(() => UserUpsertWithoutBillingCustomerInput)
    upsert?: UserUpsertWithoutBillingCustomerInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutBillingCustomerInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutBillingCustomerInput)
    update?: UserUpdateToOneWithWhereWithoutBillingCustomerInput;
}
