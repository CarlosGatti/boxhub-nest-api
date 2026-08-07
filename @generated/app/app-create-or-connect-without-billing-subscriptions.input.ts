import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { AppWhereUniqueInput } from './app-where-unique.input';
import { Type } from 'class-transformer';
import { AppCreateWithoutBillingSubscriptionsInput } from './app-create-without-billing-subscriptions.input';

@InputType()
export class AppCreateOrConnectWithoutBillingSubscriptionsInput {

    @Field(() => AppWhereUniqueInput, {nullable:false})
    @Type(() => AppWhereUniqueInput)
    where!: Prisma.AtLeast<AppWhereUniqueInput, 'id' | 'code'>;

    @Field(() => AppCreateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => AppCreateWithoutBillingSubscriptionsInput)
    create!: AppCreateWithoutBillingSubscriptionsInput;
}
