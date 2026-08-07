import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';

@InputType()
export class BillingPlanNullableRelationFilter {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    is?: BillingPlanWhereInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    isNot?: BillingPlanWhereInput;
}
