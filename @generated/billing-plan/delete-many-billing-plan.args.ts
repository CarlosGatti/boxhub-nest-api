import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanWhereInput } from './billing-plan-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyBillingPlanArgs {

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;
}
