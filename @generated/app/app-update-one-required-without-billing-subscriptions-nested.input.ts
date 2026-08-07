import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppCreateWithoutBillingSubscriptionsInput } from './app-create-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { AppCreateOrConnectWithoutBillingSubscriptionsInput } from './app-create-or-connect-without-billing-subscriptions.input';
import { AppUpsertWithoutBillingSubscriptionsInput } from './app-upsert-without-billing-subscriptions.input';
import { Prisma } from '@prisma/client';
import { AppWhereUniqueInput } from './app-where-unique.input';
import { AppUpdateToOneWithWhereWithoutBillingSubscriptionsInput } from './app-update-to-one-with-where-without-billing-subscriptions.input';

@InputType()
export class AppUpdateOneRequiredWithoutBillingSubscriptionsNestedInput {

    @Field(() => AppCreateWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => AppCreateWithoutBillingSubscriptionsInput)
    create?: AppCreateWithoutBillingSubscriptionsInput;

    @Field(() => AppCreateOrConnectWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => AppCreateOrConnectWithoutBillingSubscriptionsInput)
    connectOrCreate?: AppCreateOrConnectWithoutBillingSubscriptionsInput;

    @Field(() => AppUpsertWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => AppUpsertWithoutBillingSubscriptionsInput)
    upsert?: AppUpsertWithoutBillingSubscriptionsInput;

    @Field(() => AppWhereUniqueInput, {nullable:true})
    @Type(() => AppWhereUniqueInput)
    connect?: Prisma.AtLeast<AppWhereUniqueInput, 'id' | 'code'>;

    @Field(() => AppUpdateToOneWithWhereWithoutBillingSubscriptionsInput, {nullable:true})
    @Type(() => AppUpdateToOneWithWhereWithoutBillingSubscriptionsInput)
    update?: AppUpdateToOneWithWhereWithoutBillingSubscriptionsInput;
}
