import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class AppCount {

    @Field(() => Int, {nullable:false})
    users?: number;

    @Field(() => Int, {nullable:false})
    feedbacks?: number;

    @Field(() => Int, {nullable:false})
    homeOpsHouseholds?: number;

    @Field(() => Int, {nullable:false})
    definedAcademies?: number;

    @Field(() => Int, {nullable:false})
    billingPlans?: number;

    @Field(() => Int, {nullable:false})
    billingSubscriptions?: number;
}
