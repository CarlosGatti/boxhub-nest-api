import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingProvider } from '../prisma/billing-provider.enum';
import { BillingSubscriptionStatus } from '../prisma/billing-subscription-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { UserCreateNestedOneWithoutBillingSubscriptionsInput } from '../user/user-create-nested-one-without-billing-subscriptions.input';
import { Type } from 'class-transformer';
import { AppCreateNestedOneWithoutBillingSubscriptionsInput } from '../app/app-create-nested-one-without-billing-subscriptions.input';
import { BillingPlanCreateNestedOneWithoutSubscriptionsInput } from '../billing-plan/billing-plan-create-nested-one-without-subscriptions.input';

@InputType()
export class BillingSubscriptionCreateInput {

    @Field(() => BillingProvider, {nullable:true})
    provider?: keyof typeof BillingProvider;

    @Field(() => String, {nullable:true})
    externalCustomerId?: string;

    @Field(() => String, {nullable:false})
    externalSubscriptionId!: string;

    @Field(() => BillingSubscriptionStatus, {nullable:true})
    status?: keyof typeof BillingSubscriptionStatus;

    @Field(() => Date, {nullable:true})
    currentPeriodStart?: Date | string;

    @Field(() => Date, {nullable:true})
    currentPeriodEnd?: Date | string;

    @Field(() => Boolean, {nullable:true})
    cancelAtPeriodEnd?: boolean;

    @Field(() => Date, {nullable:true})
    canceledAt?: Date | string;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => UserCreateNestedOneWithoutBillingSubscriptionsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutBillingSubscriptionsInput)
    user!: UserCreateNestedOneWithoutBillingSubscriptionsInput;

    @Field(() => AppCreateNestedOneWithoutBillingSubscriptionsInput, {nullable:false})
    app!: AppCreateNestedOneWithoutBillingSubscriptionsInput;

    @Field(() => BillingPlanCreateNestedOneWithoutSubscriptionsInput, {nullable:true})
    plan?: BillingPlanCreateNestedOneWithoutSubscriptionsInput;
}
