import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { BillingSubscriptionUserIdAppIdCompoundUniqueInput } from './billing-subscription-user-id-app-id-compound-unique.input';
import { BillingSubscriptionWhereInput } from './billing-subscription-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { EnumBillingProviderFilter } from '../prisma/enum-billing-provider-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumBillingSubscriptionStatusFilter } from '../prisma/enum-billing-subscription-status-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';
import { AppRelationFilter } from '../app/app-relation-filter.input';
import { BillingPlanNullableRelationFilter } from '../billing-plan/billing-plan-nullable-relation-filter.input';

@InputType()
export class BillingSubscriptionWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    externalSubscriptionId?: string;

    @Field(() => BillingSubscriptionUserIdAppIdCompoundUniqueInput, {nullable:true})
    userId_appId?: BillingSubscriptionUserIdAppIdCompoundUniqueInput;

    @Field(() => [BillingSubscriptionWhereInput], {nullable:true})
    AND?: Array<BillingSubscriptionWhereInput>;

    @Field(() => [BillingSubscriptionWhereInput], {nullable:true})
    OR?: Array<BillingSubscriptionWhereInput>;

    @Field(() => [BillingSubscriptionWhereInput], {nullable:true})
    NOT?: Array<BillingSubscriptionWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    appId?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    planId?: IntNullableFilter;

    @Field(() => EnumBillingProviderFilter, {nullable:true})
    provider?: EnumBillingProviderFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    externalCustomerId?: StringNullableFilter;

    @Field(() => EnumBillingSubscriptionStatusFilter, {nullable:true})
    status?: EnumBillingSubscriptionStatusFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    currentPeriodStart?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    currentPeriodEnd?: DateTimeNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    cancelAtPeriodEnd?: BoolFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    canceledAt?: DateTimeNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    metadata?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    user?: UserRelationFilter;

    @Field(() => AppRelationFilter, {nullable:true})
    app?: AppRelationFilter;

    @Field(() => BillingPlanNullableRelationFilter, {nullable:true})
    plan?: BillingPlanNullableRelationFilter;
}
