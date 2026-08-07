import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class BillingPlanSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    appId?: number;

    @Field(() => Int, {nullable:true})
    amountCents?: number;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;
}
