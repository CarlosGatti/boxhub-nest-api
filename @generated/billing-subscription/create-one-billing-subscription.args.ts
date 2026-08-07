import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionCreateInput } from './billing-subscription-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneBillingSubscriptionArgs {

    @Field(() => BillingSubscriptionCreateInput, {nullable:false})
    @Type(() => BillingSubscriptionCreateInput)
    data!: BillingSubscriptionCreateInput;
}
