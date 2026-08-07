import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateManyPlanInput } from './billing-subscription-create-many-plan.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingSubscriptionCreateManyPlanInputEnvelope {

    @Field(() => [BillingSubscriptionCreateManyPlanInput], {nullable:false})
    @Type(() => BillingSubscriptionCreateManyPlanInput)
    data!: Array<BillingSubscriptionCreateManyPlanInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
