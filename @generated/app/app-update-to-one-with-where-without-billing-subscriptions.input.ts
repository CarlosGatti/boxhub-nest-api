import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { AppWhereInput } from './app-where.input';
import { Type } from 'class-transformer';
import { AppUpdateWithoutBillingSubscriptionsInput } from './app-update-without-billing-subscriptions.input';

@InputType()
export class AppUpdateToOneWithWhereWithoutBillingSubscriptionsInput {

    @Field(() => AppWhereInput, {nullable:true})
    @Type(() => AppWhereInput)
    where?: AppWhereInput;

    @Field(() => AppUpdateWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => AppUpdateWithoutBillingSubscriptionsInput)
    data!: AppUpdateWithoutBillingSubscriptionsInput;
}
