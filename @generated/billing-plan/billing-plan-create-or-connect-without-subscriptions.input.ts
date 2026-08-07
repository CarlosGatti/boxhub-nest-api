import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateWithoutSubscriptionsInput } from './billing-plan-create-without-subscriptions.input';

@InputType()
export class BillingPlanCreateOrConnectWithoutSubscriptionsInput {

    @Field(() => BillingPlanWhereUniqueInput, {nullable:false})
    @Type(() => BillingPlanWhereUniqueInput)
    where!: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => BillingPlanCreateWithoutSubscriptionsInput, {nullable:false})
    @Type(() => BillingPlanCreateWithoutSubscriptionsInput)
    create!: BillingPlanCreateWithoutSubscriptionsInput;
}
