import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingPlanAppIdCodeCompoundUniqueInput } from './billing-plan-app-id-code-compound-unique.input';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { AppRelationFilter } from '../app/app-relation-filter.input';
import { BillingSubscriptionListRelationFilter } from '../billing-subscription/billing-subscription-list-relation-filter.input';

@InputType()
export class BillingPlanWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => BillingPlanAppIdCodeCompoundUniqueInput, {nullable:true})
    appId_code?: BillingPlanAppIdCodeCompoundUniqueInput;

    @Field(() => [BillingPlanWhereInput], {nullable:true})
    AND?: Array<BillingPlanWhereInput>;

    @Field(() => [BillingPlanWhereInput], {nullable:true})
    OR?: Array<BillingPlanWhereInput>;

    @Field(() => [BillingPlanWhereInput], {nullable:true})
    NOT?: Array<BillingPlanWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    appId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    description?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    stripePriceId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    stripeProductId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    interval?: StringFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    amountCents?: IntNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    currency?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => AppRelationFilter, {nullable:true})
    app?: AppRelationFilter;

    @Field(() => BillingSubscriptionListRelationFilter, {nullable:true})
    subscriptions?: BillingSubscriptionListRelationFilter;
}
