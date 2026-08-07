import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { Type } from 'class-transformer';
import { BillingPlanUpdateWithoutSubscriptionsInput } from './billing-plan-update-without-subscriptions.input';

@InputType()
export class BillingPlanUpdateToOneWithWhereWithoutSubscriptionsInput {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;

    @Field(() => BillingPlanUpdateWithoutSubscriptionsInput, {nullable:false})
    @Type(() => BillingPlanUpdateWithoutSubscriptionsInput)
    data!: BillingPlanUpdateWithoutSubscriptionsInput;
}
