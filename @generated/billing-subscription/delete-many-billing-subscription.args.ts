import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyBillingSubscriptionArgs {

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    @Type(() => BillingSubscriptionWhereInput)
    where?: BillingSubscriptionWhereInput;
}
