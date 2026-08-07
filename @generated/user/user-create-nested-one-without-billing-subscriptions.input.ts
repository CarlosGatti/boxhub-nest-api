import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutBillingSubscriptionsInput } from './user-create-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutBillingSubscriptionsInput } from './user-create-or-connect-without-billing-subscriptions.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutBillingSubscriptionsInput {

    @Field(() => UserCreateWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => UserCreateWithoutBillingSubscriptionsInput)
    create?: UserCreateWithoutBillingSubscriptionsInput;

    @Field(() => UserCreateOrConnectWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutBillingSubscriptionsInput)
    connectOrCreate?: UserCreateOrConnectWithoutBillingSubscriptionsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
