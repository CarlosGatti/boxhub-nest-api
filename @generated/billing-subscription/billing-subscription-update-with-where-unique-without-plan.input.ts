import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionUpdateWithoutPlanInput } from './billing-subscription-update-without-plan.input';

@InputType()
export class BillingSubscriptionUpdateWithWhereUniqueWithoutPlanInput {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionUpdateWithoutPlanInput, {nullable:false})
    @Type(() => BillingSubscriptionUpdateWithoutPlanInput)
    data!: BillingSubscriptionUpdateWithoutPlanInput;
}
