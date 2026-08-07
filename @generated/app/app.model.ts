import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { UserAppAccess } from '../user-app-access/user-app-access.model';
import { Feedback } from '../feedback/feedback.model';
import { HomeOpsHousehold } from '../home-ops-household/home-ops-household.model';
import { DefinedAcademy } from '../defined-academy/defined-academy.model';
import { BillingPlan } from '../billing-plan/billing-plan.model';
import { BillingSubscription } from '../billing-subscription/billing-subscription.model';
import { AppCount } from './app-count.output';

@ObjectType()
export class App {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    description!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => [UserAppAccess], {nullable:true})
    users?: Array<UserAppAccess>;

    @Field(() => [Feedback], {nullable:true})
    feedbacks?: Array<Feedback>;

    @Field(() => [HomeOpsHousehold], {nullable:true})
    homeOpsHouseholds?: Array<HomeOpsHousehold>;

    @Field(() => [DefinedAcademy], {nullable:true})
    definedAcademies?: Array<DefinedAcademy>;

    @Field(() => [BillingPlan], {nullable:true})
    billingPlans?: Array<BillingPlan>;

    @Field(() => [BillingSubscription], {nullable:true})
    billingSubscriptions?: Array<BillingSubscription>;

    @Field(() => AppCount, {nullable:false})
    _count?: AppCount;
}
