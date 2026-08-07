import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutBillingCustomerInput } from './user-update-without-billing-customer.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutBillingCustomerInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutBillingCustomerInput, {nullable:false})
    @Type(() => UserUpdateWithoutBillingCustomerInput)
    data!: UserUpdateWithoutBillingCustomerInput;
}
