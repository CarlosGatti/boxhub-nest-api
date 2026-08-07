import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingSubscriptionUncheckedCreateNestedManyWithoutPlanInput } from '../billing-subscription/billing-subscription-unchecked-create-nested-many-without-plan.input';

@InputType()
export class BillingPlanUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:false})
    appId!: number;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => String, {nullable:true})
    stripePriceId?: string;

    @Field(() => String, {nullable:true})
    stripeProductId?: string;

    @Field(() => String, {nullable:false})
    interval!: string;

    @Field(() => Int, {nullable:true})
    amountCents?: number;

    @Field(() => String, {nullable:true})
    currency?: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => BillingSubscriptionUncheckedCreateNestedManyWithoutPlanInput, {nullable:true})
    subscriptions?: BillingSubscriptionUncheckedCreateNestedManyWithoutPlanInput;
}
