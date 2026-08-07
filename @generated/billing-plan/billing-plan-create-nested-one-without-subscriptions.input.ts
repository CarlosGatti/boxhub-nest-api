import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanCreateWithoutSubscriptionsInput } from './billing-plan-create-without-subscriptions.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateOrConnectWithoutSubscriptionsInput } from './billing-plan-create-or-connect-without-subscriptions.input';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';

@InputType()
export class BillingPlanCreateNestedOneWithoutSubscriptionsInput {

    @Field(() => BillingPlanCreateWithoutSubscriptionsInput, {nullable:true})
    @Type(() => BillingPlanCreateWithoutSubscriptionsInput)
    create?: BillingPlanCreateWithoutSubscriptionsInput;

    @Field(() => BillingPlanCreateOrConnectWithoutSubscriptionsInput, {nullable:true})
    @Type(() => BillingPlanCreateOrConnectWithoutSubscriptionsInput)
    connectOrCreate?: BillingPlanCreateOrConnectWithoutSubscriptionsInput;

    @Field(() => BillingPlanWhereUniqueInput, {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    connect?: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;
}
