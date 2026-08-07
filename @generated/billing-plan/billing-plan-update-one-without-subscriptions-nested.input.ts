import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanCreateWithoutSubscriptionsInput } from './billing-plan-create-without-subscriptions.input';
import { Type } from 'class-transformer';
import { BillingPlanCreateOrConnectWithoutSubscriptionsInput } from './billing-plan-create-or-connect-without-subscriptions.input';
import { BillingPlanUpsertWithoutSubscriptionsInput } from './billing-plan-upsert-without-subscriptions.input';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { Prisma } from '@prisma/client';
import { BillingPlanWhereUniqueInput } from './billing-plan-where-unique.input';
import { BillingPlanUpdateToOneWithWhereWithoutSubscriptionsInput } from './billing-plan-update-to-one-with-where-without-subscriptions.input';

@InputType()
export class BillingPlanUpdateOneWithoutSubscriptionsNestedInput {

    @Field(() => BillingPlanCreateWithoutSubscriptionsInput, {nullable:true})
    @Type(() => BillingPlanCreateWithoutSubscriptionsInput)
    create?: BillingPlanCreateWithoutSubscriptionsInput;

    @Field(() => BillingPlanCreateOrConnectWithoutSubscriptionsInput, {nullable:true})
    @Type(() => BillingPlanCreateOrConnectWithoutSubscriptionsInput)
    connectOrCreate?: BillingPlanCreateOrConnectWithoutSubscriptionsInput;

    @Field(() => BillingPlanUpsertWithoutSubscriptionsInput, {nullable:true})
    @Type(() => BillingPlanUpsertWithoutSubscriptionsInput)
    upsert?: BillingPlanUpsertWithoutSubscriptionsInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    disconnect?: BillingPlanWhereInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    delete?: BillingPlanWhereInput;

    @Field(() => BillingPlanWhereUniqueInput, {nullable:true})
    @Type(() => BillingPlanWhereUniqueInput)
    connect?: Prisma.AtLeast<BillingPlanWhereUniqueInput, 'id' | 'appId_code'>;

    @Field(() => BillingPlanUpdateToOneWithWhereWithoutSubscriptionsInput, {nullable:true})
    @Type(() => BillingPlanUpdateToOneWithWhereWithoutSubscriptionsInput)
    update?: BillingPlanUpdateToOneWithWhereWithoutSubscriptionsInput;
}
