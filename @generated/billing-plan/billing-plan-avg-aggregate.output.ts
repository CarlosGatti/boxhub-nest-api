import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class BillingPlanAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    appId?: number;

    @Field(() => Float, {nullable:true})
    amountCents?: number;

    @Field(() => Float, {nullable:true})
    sortOrder?: number;
}
