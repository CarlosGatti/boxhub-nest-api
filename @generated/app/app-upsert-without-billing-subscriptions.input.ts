import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppUpdateWithoutBillingSubscriptionsInput } from './app-update-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { AppCreateWithoutBillingSubscriptionsInput } from './app-create-without-billing-subscriptions.input';
import { AppWhereInput } from './app-where.input';

@InputType()
export class AppUpsertWithoutBillingSubscriptionsInput {

    @Field(() => AppUpdateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => AppUpdateWithoutBillingSubscriptionsInput)
    update!: AppUpdateWithoutBillingSubscriptionsInput;

    @Field(() => AppCreateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => AppCreateWithoutBillingSubscriptionsInput)
    create!: AppCreateWithoutBillingSubscriptionsInput;

    @Field(() => AppWhereInput, {nullable:true})
    @Type(() => AppWhereInput)
    where?: AppWhereInput;
}
