import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';

@InputType()
export class BillingPlanListRelationFilter {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    every?: BillingPlanWhereInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    some?: BillingPlanWhereInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    none?: BillingPlanWhereInput;
}
