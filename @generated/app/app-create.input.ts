import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserAppAccessCreateNestedManyWithoutAppInput } from '../user-app-access/user-app-access-create-nested-many-without-app.input';
import { FeedbackCreateNestedManyWithoutTargetAppInput } from '../feedback/feedback-create-nested-many-without-target-app.input';
import { HomeOpsHouseholdCreateNestedManyWithoutAppInput } from '../home-ops-household/home-ops-household-create-nested-many-without-app.input';
import { DefinedAcademyCreateNestedManyWithoutAppInput } from '../defined-academy/defined-academy-create-nested-many-without-app.input';
import { BillingPlanCreateNestedManyWithoutAppInput } from '../billing-plan/billing-plan-create-nested-many-without-app.input';
import { BillingSubscriptionCreateNestedManyWithoutAppInput } from '../billing-subscription/billing-subscription-create-nested-many-without-app.input';

@InputType()
export class AppCreateInput {

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => UserAppAccessCreateNestedManyWithoutAppInput, {nullable:true})
    users?: UserAppAccessCreateNestedManyWithoutAppInput;

    @Field(() => FeedbackCreateNestedManyWithoutTargetAppInput, {nullable:true})
    feedbacks?: FeedbackCreateNestedManyWithoutTargetAppInput;

    @Field(() => HomeOpsHouseholdCreateNestedManyWithoutAppInput, {nullable:true})
    homeOpsHouseholds?: HomeOpsHouseholdCreateNestedManyWithoutAppInput;

    @Field(() => DefinedAcademyCreateNestedManyWithoutAppInput, {nullable:true})
    definedAcademies?: DefinedAcademyCreateNestedManyWithoutAppInput;

    @Field(() => BillingPlanCreateNestedManyWithoutAppInput, {nullable:true})
    billingPlans?: BillingPlanCreateNestedManyWithoutAppInput;

    @Field(() => BillingSubscriptionCreateNestedManyWithoutAppInput, {nullable:true})
    billingSubscriptions?: BillingSubscriptionCreateNestedManyWithoutAppInput;
}
