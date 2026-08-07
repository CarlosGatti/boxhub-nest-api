import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateManyUserInput } from './billing-subscription-create-many-user.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingSubscriptionCreateManyUserInputEnvelope {

    @Field(() => [BillingSubscriptionCreateManyUserInput], {nullable:false})
    @Type(() => BillingSubscriptionCreateManyUserInput)
    data!: Array<BillingSubscriptionCreateManyUserInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
