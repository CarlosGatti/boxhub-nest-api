import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionUpdateWithoutPlanInput } from './billing-subscription-update-without-plan.input';
import { BillingSubscriptionCreateWithoutPlanInput } from './billing-subscription-create-without-plan.input';

@InputType()
export class BillingSubscriptionUpsertWithWhereUniqueWithoutPlanInput {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionUpdateWithoutPlanInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateWithoutPlanInput)
    update!: BillingSubscriptionUpdateWithoutPlanInput;

    @Field(() => BillingSubscriptionCreateWithoutPlanInput, {nullable:false})
    @Type(() => BillingSubscriptionCreateWithoutPlanInput)
    create!: BillingSubscriptionCreateWithoutPlanInput;
}
