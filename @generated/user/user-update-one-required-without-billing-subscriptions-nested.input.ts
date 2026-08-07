import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutBillingSubscriptionsInput } from './user-create-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutBillingSubscriptionsInput } from './user-create-or-connect-without-billing-subscriptions.input';
import { UserUpsertWithoutBillingSubscriptionsInput } from './user-upsert-without-billing-subscriptions.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutBillingSubscriptionsInput } from './user-update-to-one-with-where-without-billing-subscriptions.input';

@InputType()
export class UserUpdateOneRequiredWithoutBillingSubscriptionsNestedInput {

    @Field(() => UserCreateWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => UserCreateWithoutBillingSubscriptionsInput)
    create?: UserCreateWithoutBillingSubscriptionsInput;

    @Field(() => UserCreateOrConnectWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutBillingSubscriptionsInput)
    connectOrCreate?: UserCreateOrConnectWithoutBillingSubscriptionsInput;

    @Field(() => UserUpsertWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => UserUpsertWithoutBillingSubscriptionsInput)
    upsert?: UserUpsertWithoutBillingSubscriptionsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutBillingSubscriptionsInput)
    update?: UserUpdateToOneWithWhereWithoutBillingSubscriptionsInput;
}
