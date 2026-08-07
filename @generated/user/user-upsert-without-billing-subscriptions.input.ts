import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutBillingSubscriptionsInput } from './user-update-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutBillingSubscriptionsInput } from './user-create-without-billing-subscriptions.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutBillingSubscriptionsInput {

    @Field(() => UserUpdateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => UserUpdateWithoutBillingSubscriptionsInput)
    update!: UserUpdateWithoutBillingSubscriptionsInput;

    @Field(() => UserCreateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => UserCreateWithoutBillingSubscriptionsInput)
    create!: UserCreateWithoutBillingSubscriptionsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
