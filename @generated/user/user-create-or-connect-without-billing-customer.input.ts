import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutBillingCustomerInput } from './user-create-without-billing-customer.input';

@InputType()
export class UserCreateOrConnectWithoutBillingCustomerInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutBillingCustomerInput, {nullable:false})
    @Type(() => UserCreateWithoutBillingCustomerInput)
    create!: UserCreateWithoutBillingCustomerInput;
}
