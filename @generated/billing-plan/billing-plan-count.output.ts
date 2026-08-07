import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class BillingPlanCount {

    @Field(() => Int, {nullable:false})
    subscriptions?: number;
}
