import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutBillingSubscriptionsInput } from './user-update-without-billing-subscriptions.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutBillingSubscriptionsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => UserUpdateWithoutBillingSubscriptionsInput)
    data!: UserUpdateWithoutBillingSubscriptionsInput;
}
