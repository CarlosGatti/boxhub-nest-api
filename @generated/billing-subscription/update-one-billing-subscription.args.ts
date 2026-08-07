import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingSubscriptionUpdateInput } from './billing-subscription-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';

@ArgsType()
export class UpdateOneBillingSubscriptionArgs {

    @Field(() => BillingSubscriptionUpdateInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateInput)
    data!: BillingSubscriptionUpdateInput;

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;
}
