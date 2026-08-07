import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { AppWhereInput } from './app-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { UserAppAccessListRelationFilter } from '../user-app-access/user-app-access-list-relation-filter.input';
import { FeedbackListRelationFilter } from '../feedback/feedback-list-relation-filter.input';
import { HomeOpsHouseholdListRelationFilter } from '../home-ops-household/home-ops-household-list-relation-filter.input';
import { DefinedAcademyListRelationFilter } from '../defined-academy/defined-academy-list-relation-filter.input';
import { BillingPlanListRelationFilter } from '../billing-plan/billing-plan-list-relation-filter.input';
import { BillingSubscriptionListRelationFilter } from '../billing-subscription/billing-subscription-list-relation-filter.input';

@InputType()
export class AppWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    code?: string;

    @Field(() => [AppWhereInput], {nullable:true})
    AND?: Array<AppWhereInput>;

    @Field(() => [AppWhereInput], {nullable:true})
    OR?: Array<AppWhereInput>;

    @Field(() => [AppWhereInput], {nullable:true})
    NOT?: Array<AppWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    description?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => UserAppAccessListRelationFilter, {nullable:true})
    users?: UserAppAccessListRelationFilter;

    @Field(() => FeedbackListRelationFilter, {nullable:true})
    feedbacks?: FeedbackListRelationFilter;

    @Field(() => HomeOpsHouseholdListRelationFilter, {nullable:true})
    homeOpsHouseholds?: HomeOpsHouseholdListRelationFilter;

    @Field(() => DefinedAcademyListRelationFilter, {nullable:true})
    definedAcademies?: DefinedAcademyListRelationFilter;

    @Field(() => BillingPlanListRelationFilter, {nullable:true})
    billingPlans?: BillingPlanListRelationFilter;

    @Field(() => BillingSubscriptionListRelationFilter, {nullable:true})
    billingSubscriptions?: BillingSubscriptionListRelationFilter;
}
