import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionUpdateManyMutationInput } from './billing-subscription-update-many-mutation.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';

@ArgsType()
export class UpdateManyBillingSubscriptionArgs {

    @Field(() => BillingSubscriptionUpdateManyMutationInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateManyMutationInput)
    data!: BillingSubscriptionUpdateManyMutationInput;

    @Field(() => BillingSubscriptionWhereInput, {nullable:true})
    @Type(() => BillingSubscriptionWhereInput)
    where?: BillingSubscriptionWhereInput;
}
