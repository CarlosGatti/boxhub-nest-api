import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingSubscriptionWhereUniqueInput } from './billing-subscription-where-unique.input';
import { Type } from 'class-transformer';
import { BillingSubscriptionCreateWithoutPlanInput } from './billing-subscription-create-without-plan.input';

@InputType()
export class BillingSubscriptionCreateOrConnectWithoutPlanInput {

    @Field(() => BillingSubscriptionWhereUniqueInput, {nullable:false})
    @Type(() => BillingSubscriptionWhereUniqueInput)
    where!: Prisma.AtLeast<BillingSubscriptionWhereUniqueInput, 'id' | 'externalSubscriptionId' | 'userId_appId'>;

    @Field(() => BillingSubscriptionCreateWithoutPlanInput, {nullable:false})
    @Type(() => BillingSubscriptionCreateWithoutPlanInput)
    create!: BillingSubscriptionCreateWithoutPlanInput;
}
