import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanUpdateWithoutSubscriptionsInput } from './billing-plan-update-without-subscriptions.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateWithoutSubscriptionsInput } from './billing-plan-create-without-subscriptions.input';
import { BillingPlanWhereInput } from './billing-plan-where.input';

@InputType()
export class BillingPlanUpsertWithoutSubscriptionsInput {

    @Field(() => BillingPlanUpdateWithoutSubscriptionsInput, {nullable:false})
    @Type(() => BillingPlanUpdateWithoutSubscriptionsInput)
    update!: BillingPlanUpdateWithoutSubscriptionsInput;

    @Field(() => BillingPlanCreateWithoutSubscriptionsInput, {nullable:false})
    @Type(() => BillingPlanCreateWithoutSubscriptionsInput)
    create!: BillingPlanCreateWithoutSubscriptionsInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;
}
