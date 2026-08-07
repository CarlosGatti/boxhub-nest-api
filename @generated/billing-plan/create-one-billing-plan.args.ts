import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanCreateInput } from './billing-plan-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneBillingPlanArgs {

    @Field(() => BillingPlanCreateInput, {nullable:false})
    @Type(() => BillingPlanCreateInput)
    data!: BillingPlanCreateInput;
}
