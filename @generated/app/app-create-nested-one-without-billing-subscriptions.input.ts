import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppCreateWithoutBillingSubscriptionsInput } from './app-create-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { AppCreateOrConnectWithoutBillingSubscriptionsInput } from './app-create-or-connect-without-billing-subscriptions.input';
import { Prisma } from '@prisma/client';
import { AppWhereUniqueInput } from './app-where-unique.input';

@InputType()
export class AppCreateNestedOneWithoutBillingSubscriptionsInput {

    @Field(() => AppCreateWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => AppCreateWithoutBillingSubscriptionsInput)
    create?: AppCreateWithoutBillingSubscriptionsInput;

    @Field(() => AppCreateOrConnectWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => AppCreateOrConnectWithoutBillingSubscriptionsInput)
    connectOrCreate?: AppCreateOrConnectWithoutBillingSubscriptionsInput;

    @Field(() => AppWhereUniqueInput, {nullable:true})
    @Type(() => AppWhereUniqueInput)
    connect?: Prisma.AtLeast<AppWhereUniqueInput, 'id' | 'code'>;
}
