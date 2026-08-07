import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanScalarWhereInput } from './billing-plan-scalar-where.input';
import { Type } from 'class-transformer';
import { BillingPlanUpdateManyMutationInput } from './billing-plan-update-many-mutation.input';

@InputType()
export class BillingPlanUpdateManyWithWhereWithoutAppInput {

    @Field(() => BillingPlanScalarWhereInput, {nullable:false})
    @Type(() => BillingPlanScalarWhereInput)
    where!: BillingPlanScalarWhereInput;

    @Field(() => BillingPlanUpdateManyMutationInput, {nullable:false})
    @Type(() => BillingPlanUpdateManyMutationInput)
    data!: BillingPlanUpdateManyMutationInput;
}
