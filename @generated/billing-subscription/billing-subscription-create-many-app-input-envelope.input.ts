import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingSubscriptionCreateManyAppInput } from './billing-subscription-create-many-app.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingSubscriptionCreateManyAppInputEnvelope {

    @Field(() => [BillingSubscriptionCreateManyAppInput], {nullable:false})
    @Type(() => BillingSubscriptionCreateManyAppInput)
    data!: Array<BillingSubscriptionCreateManyAppInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
