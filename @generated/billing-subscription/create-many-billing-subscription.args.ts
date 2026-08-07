import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionCreateManyInput } from './billing-subscription-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyBillingSubscriptionArgs {

    @Field(() => [BillingSubscriptionCreateManyInput], {nullable:false})
    @Type(() => BillingSubscriptionCreateManyInput)
    data!: Array<BillingSubscriptionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
