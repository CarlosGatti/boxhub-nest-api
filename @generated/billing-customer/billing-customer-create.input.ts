import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateNestedOneWithoutBillingCustomerInput } from '../user/user-create-nested-one-without-billing-customer.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingCustomerCreateInput {

    @Field(() => String, {nullable:false})
    stripeCustomerId!: string;

    @Field(() => String, {nullable:false})
    email!: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => UserCreateNestedOneWithoutBillingCustomerInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutBillingCustomerInput)
    user!: UserCreateNestedOneWithoutBillingCustomerInput;
}
