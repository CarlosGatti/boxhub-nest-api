import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutBillingCustomerInput } from './user-update-without-billing-customer.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutBillingCustomerInput } from './user-create-without-billing-customer.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutBillingCustomerInput {

    @Field(() => UserUpdateWithoutBillingCustomerInput, {nullable:false})
    @Type(() => UserUpdateWithoutBillingCustomerInput)
    update!: UserUpdateWithoutBillingCustomerInput;

    @Field(() => UserCreateWithoutBillingCustomerInput, {nullable:false})
    @Type(() => UserCreateWithoutBillingCustomerInput)
    create!: UserCreateWithoutBillingCustomerInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
