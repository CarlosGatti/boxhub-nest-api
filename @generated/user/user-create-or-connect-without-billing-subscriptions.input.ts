import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutBillingSubscriptionsInput } from './user-create-without-billing-subscriptions.input';

@InputType()
export class UserCreateOrConnectWithoutBillingSubscriptionsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => UserCreateWithoutBillingSubscriptionsInput)
    create!: UserCreateWithoutBillingSubscriptionsInput;
}
