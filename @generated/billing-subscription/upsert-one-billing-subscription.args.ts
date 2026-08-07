import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateInput } from './billing-subscription-create.input';
import { BillingSubscriptionUpdateInput } from './billing-subscription-update.input';

@ArgsType()
export class UpsertOneBillingSubscriptionArgs {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionCreateInput, {nullable:false})
    @Type(() => BillingSubscriptionCreateInput)
    create!: BillingSubscriptionCreateInput;

    @Field(() => BillingSubscriptionUpdateInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateInput)
    update!: BillingSubscriptionUpdateInput;
}
