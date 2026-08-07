import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanUpdateManyMutationInput } from './billing-plan-update-many-mutation.input';
import { Type } from 'class-transformer';
import { BillingPlanWhereInput } from './billing-plan-where.input';

@ArgsType()
export class UpdateManyBillingPlanArgs {

    @Field(() => BillingPlanUpdateManyMutationInput, {nullable:false})
    @Type(() => BillingPlanUpdateManyMutationInput)
    data!: BillingPlanUpdateManyMutationInput;

    @Field(() => BillingPlanWhereInput, {nullable:true})
    @Type(() => BillingPlanWhereInput)
    where?: BillingPlanWhereInput;
}
